import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ReadySchema, ServerErrorResponse } from '../components'

export const readyHandler = new Hono().get(
  '/ready',
  describeRoute({
    operationId: 'GetReady',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReadySchema)) },
        },
        description: 'The instance is ready',
      },
      default: ServerErrorResponse,
    },
    summary: 'Get the readiness of an instance at startup',
    tags: ['Ready'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
