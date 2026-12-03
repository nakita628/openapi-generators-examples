import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorEnvelopeSchema, HealthResponseSchema } from '../components'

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

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'getHealth',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HealthResponseSchema)) },
        },
        description: 'Gateway liveness and uptime',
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
    },
    summary: 'Returns process liveness and uptime without a backend RPC.',
    tags: ['health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
