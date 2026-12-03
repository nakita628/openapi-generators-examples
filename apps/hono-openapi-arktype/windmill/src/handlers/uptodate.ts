import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const uptodateHandler = new Hono().get(
  '/uptodate',
  describeRoute({
    summary: 'is backend up to date',
    operationId: 'backendUptodate',
    tags: ['settings'],
    responses: {
      '200': {
        description: 'is backend up to date',
        content: { 'text/plain': { schema: resolver(type('string')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
