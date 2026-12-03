import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ReadySchema, GeneralServerErrorResponse } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(ReadySchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ReadySchema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
