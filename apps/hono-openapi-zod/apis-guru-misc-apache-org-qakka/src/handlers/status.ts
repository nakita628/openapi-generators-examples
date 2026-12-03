import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description: '',
    operationId: 'status',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.object({})) } },
        description: 'successful operation',
      },
    },
    summary: 'Status of webapp.',
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
