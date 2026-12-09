import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
        content: { 'application/json; charset=utf-8': { schema: resolver(type({})) } },
      },
    },
  }),
  validator('query', type({ 'sql?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
