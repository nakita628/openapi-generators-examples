import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiStatusMessageSchema, HealthCheckResponseSchema } from '../components'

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
      'The `/ready` endpoint is used for readiness checks and can be renamed using the `readiness_check_endpoint_name` configuration option.',
    operationId: 'ready',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              description: 'Tyk GW Ready',
              details: {
                redis: {
                  componentType: 'datastore',
                  status: 'pass',
                  time: '2020-05-19T03:42:55+01:00',
                },
              },
              status: 'pass',
              version: 'v5.5.0-dev',
            },
            schema: resolver(toStandardSchemaV1(HealthCheckResponseSchema)),
          },
        },
        description: 'Success.',
      },
      '405': {
        content: {
          'application/json': {
            example: { message: 'Method Not Allowed', status: 'error' },
            schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
          },
        },
        description: 'Method Not Allowed',
      },
      '503': {
        content: {
          'application/json': {
            example: { message: 'Redis connection not available', status: 'error' },
            schema: resolver(toStandardSchemaV1(ApiStatusMessageSchema)),
          },
        },
        description: 'Service Unavailable',
      },
    },
    summary: 'Check if the Tyk Gateway is ready to serve requests.',
    tags: ['Health Checking'],
  }),
  (c) => { throw new Error('Not implemented') },
)
