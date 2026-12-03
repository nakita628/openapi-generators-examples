import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorEnvelopeSchema, ReadyResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const readyHandler = new Hono().get(
  '/ready',
  describeRoute({
    description:
      '`/health` is liveness and stays 200 while the process answers, so a liveness probe never\nrestarts a draining process; this route reports acceptance instead. Readiness covers the process\nlifecycle only: Fluss cluster availability surfaces through request errors and metrics, not by\nunloading every gateway instance at once.',
    operationId: 'getReady',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ReadyResponseSchema)) },
        },
        description: 'The gateway accepts application traffic',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'This operation accepts no query parameters',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'Wrong method for this route',
      },
      '503': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'The gateway is starting or shutting down',
      },
    },
    summary: 'Readiness for load balancers and readiness probes.',
    tags: ['health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
