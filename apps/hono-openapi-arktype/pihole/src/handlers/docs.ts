import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const docsHandler = new Hono().get(
  '/docs',
  describeRoute({
    summary: 'Get the embedded API documentation rendered as HTML',
    tags: ['Documentation'],
    operationId: 'get_docs',
    security: [],
    description:
      'This API hook returns the embedded API documentation rendered as HTML. Note that this endpoint is supposed to be accessed from web browsers only. The automatically generated `curl` example will *not* create a *full* (as in: self-contained) clone of the documentation.\n',
    responses: {
      '200': {
        description: 'OK',
        content: { 'text/html': { schema: resolver(type('string').describe('HTML document')) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
