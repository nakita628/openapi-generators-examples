import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ToolClassSchema } from '../components'

export const toolClassesHandler = new Hono().get(
  '/toolClasses',
  describeRoute({
    summary: 'List all tool types',
    operationId: 'toolClassesGet',
    description: 'This endpoint returns all tool-classes available.\n',
    tags: ['GA4GH'],
    responses: {
      '200': {
        description: 'A list of potential tool classes.',
        content: { 'application/json': { schema: resolver(type(ToolClassSchema).array()) } },
      },
    },
    security: [{ BEARER: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
