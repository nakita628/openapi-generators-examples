import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['その他'],
    summary: 'Get Portal Page',
    description: 'ポータルページを返します。',
    operationId: 'get_portal_page',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'text/html': { schema: resolver(z.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
