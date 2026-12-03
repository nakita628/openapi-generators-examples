import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HealthCheckSchema, GeneralServerErrorResponse } from '../components'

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
    operationId: 'GetHealth',
    tags: ['Health', 'System information endpoints'],
    summary: 'Retrieve the health of the instance',
    description:
      "Returns the health of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` reduce the response body\nfor callers without operator permissions.\nThose callers don't receive check messages, measure groups, `version`,\nor `commit`.\nThe status code never changes.\n",
    servers: [{ url: '' }],
    responses: {
      '200': {
        description:
          'The instance is healthy.\nThe response body contains the health check items and status.\n',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(HealthCheckSchema)),
            example: {
              name: 'influxdb',
              status: 'pass',
              message: 'healthy',
              checks: [{ name: 'shards', status: 'pass', failures: { count: 0, unit: 'shards' } }],
              version: 'v2.10.0',
              commit: '310ee146d9',
            },
          },
        },
      },
      '503': {
        description:
          'The instance is unhealthy.\n`message` contains the message of the first failing check.\n',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckSchema)) },
        },
      },
      default: GeneralServerErrorResponse,
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
