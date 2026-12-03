import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const resourcesHandler = new Hono().get(
  '/resources',
  describeRoute({
    operationId: 'GetResources',
    tags: ['Resources', 'System information endpoints'],
    summary: 'List all known resources',
    responses: {
      '200': {
        description: 'All resources targets',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
          },
        },
      },
      default: {
        description: 'Internal server error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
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
