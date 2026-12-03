import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RoutesSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'GetRoutes',
    responses: {
      default: {
        content: { 'application/json': { schema: resolver(RoutesSchema) } },
        description: 'All routes',
      },
    },
    summary: 'List all top level routes',
    tags: ['Routes'],
  }),
  validator('header', type({ 'zap-trace-span?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
