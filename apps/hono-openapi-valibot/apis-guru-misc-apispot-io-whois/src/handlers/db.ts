import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const dbHandler = new Hono().get(
  '/db',
  describeRoute({
    description: 'Query domain database',
    operationId: 'queryDb',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: 'OK',
      },
    },
  }),
  validator('query', v.object({ query: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
