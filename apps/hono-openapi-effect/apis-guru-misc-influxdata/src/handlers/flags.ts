import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, FlagsSchema } from '../components'

export const flagsHandler = new Hono().get(
  '/flags',
  describeRoute({
    operationId: 'GetFlags',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(FlagsSchema)) },
        },
        description: 'Feature flags for the currently authenticated user',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Return the feature flags for the currently authenticated user',
    tags: ['Users'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
