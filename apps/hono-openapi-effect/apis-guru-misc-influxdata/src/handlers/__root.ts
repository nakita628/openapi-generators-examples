import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RoutesSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'GetRoutes',
    responses: {
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoutesSchema)) },
        },
        description: 'All routes',
      },
    },
    summary: 'List all top level routes',
    tags: ['Routes'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
