import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const explorerHandler = new Hono().get(
  '/explorer',
  describeRoute({
    operationId: 'get_explorer',
    summary: 'GET /explorer',
    description:
      'Submit arbitrary SQL queries to the database. This call counts as 10 calls for rate limit (but not billing) purposes.',
    tags: ['explorer'],
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json; charset=utf-8': { schema: resolver(v.object({})) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ sql: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
