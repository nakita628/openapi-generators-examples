import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenericErrorSchema, EmptyResponseResponse } from '../components'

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

export const decisionsHandler = new Hono().get(
  '/decisions',
  describeRoute({
    description:
      "> This endpoint works with all HTTP Methods (GET, POST, PUT, ...) and matches every path prefixed with /decisions.\n\nThis endpoint mirrors the proxy capability of ORY Oathkeeper's proxy functionality but instead of forwarding the\nrequest to the upstream server, returns 200 (request should be allowed), 401 (unauthorized), or 403 (forbidden)\nstatus codes. This endpoint can be used to integrate with other API Proxies like Ambassador, Kong, Envoy, and many more.",
    operationId: 'decisions',
    responses: {
      '200': EmptyResponseResponse,
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
    },
    summary: 'Access Control Decision API',
    tags: ['api'],
  }),
  (c) => { throw new Error('Not implemented') },
)
