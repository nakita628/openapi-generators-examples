import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Responds with all supported endpoints URLs for v2 version.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: 'Supported endpoints',
      },
    },
    summary: 'List supported endpoints URLs',
    tags: ['API info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
