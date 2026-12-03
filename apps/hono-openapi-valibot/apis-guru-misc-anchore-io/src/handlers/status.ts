import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ApiErrorResponseSchema, StatusResponseSchema } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description: 'Get the API service status',
    operationId: 'get_status',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(StatusResponseSchema) } },
        description: 'Status listing',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
        description: 'Internal error',
      },
    },
    summary: 'Service status',
    tags: ['System'],
  }),
  (c) => { throw new Error('Not implemented') },
)
