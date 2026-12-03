import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['App'],
    summary: 'Is Healthy',
    operationId: 'is_healthy__get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'text/plain': { schema: resolver(v.string()) } },
      },
    },
    security: [],
    description: '**Access:** Public — no authentication required.',
  }),
  (c) => { throw new Error('Not implemented') },
)
