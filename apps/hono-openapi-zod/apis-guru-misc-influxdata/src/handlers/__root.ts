import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
