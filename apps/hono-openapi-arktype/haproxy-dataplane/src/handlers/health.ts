import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { HealthSchema, DefaultErrorResponse } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description: 'Return managed services health',
    operationId: 'getHealth',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(HealthSchema) } },
        description: 'Success',
      },
      default: DefaultErrorResponse,
    },
    summary: 'Return managed services health',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
