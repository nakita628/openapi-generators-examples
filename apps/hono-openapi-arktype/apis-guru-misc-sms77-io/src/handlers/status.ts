import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    operationId: 'Status',
    responses: {
      '200': { content: { 'text/plain': { schema: resolver(type('string')) } }, description: 'OK' },
    },
    tags: ['status'],
  }),
  validator('query', type({ msg_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
