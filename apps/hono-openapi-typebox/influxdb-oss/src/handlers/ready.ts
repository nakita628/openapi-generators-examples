import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ReadySchema, GeneralServerErrorResponse } from '../components'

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
    operationId: 'GetReady',
    tags: ['Ready', 'System information endpoints'],
    summary: 'Get the readiness of an instance at startup',
    description:
      'Returns the readiness of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` can withhold `checks`\nfrom callers without operator permissions.\nThey never change the status code.\n',
    servers: [{ url: '' }],
    responses: {
      '200': {
        description: 'The instance is ready',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReadySchema)),
            example: {
              status: 'ready',
              started: '2026-05-26T15:42:30.123456789Z',
              up: '1m32.4s',
              uptime: { value: 92.4, unit: 'seconds' },
            },
          },
        },
      },
      '503': {
        description:
          "The instance is starting or shutting down.\n`checks` contains only the ready gates that haven't passed.\n",
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReadySchema)),
            example: {
              status: 'starting',
              started: '2026-05-26T15:42:30.123456789Z',
              up: '1.2s',
              uptime: { value: 1.2, unit: 'seconds' },
              checks: [
                {
                  name: 'shards',
                  status: 'fail',
                  message: 'loading shards 47.0% (94 / 200)',
                  progress: { completed: 94, total: 200, unit: 'shards' },
                },
              ],
            },
          },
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
