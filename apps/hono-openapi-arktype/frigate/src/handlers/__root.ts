import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['App'],
    summary: 'Is Healthy',
    operationId: 'is_healthy__get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
    security: [],
    description: '**Access:** Public — no authentication required.',
  }),
  (c) => { throw new Error('Not implemented') },
)
