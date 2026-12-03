import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ApiResponseSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Return index page',
    operationId: 'getDefaultPage',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Index page',
    tags: ['patrowl-engine'],
  }),
  (c) => { throw new Error('Not implemented') },
)
