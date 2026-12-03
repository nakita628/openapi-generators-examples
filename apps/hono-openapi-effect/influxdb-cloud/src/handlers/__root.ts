import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RoutesSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'GetRoutes',
    summary: 'List all top level routes',
    description:
      'Retrieves all the top level routes for the InfluxDB API.\n\n#### Limitations\n\n- Only returns top level routes--for example, the response contains\n`"tasks":"/api/v2/tasks"`, and doesn\'t contain resource-specific routes\nfor tasks (`/api/v2/tasks/TASK_ID/...`).\n',
    tags: ['Routes', 'System information endpoints'],
    responses: {
      '200': {
        description:
          'Success.\nThe response body contains key-value pairs with the resource name and\ntop-level route.\n',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoutesSchema)) },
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
