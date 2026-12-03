import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const dbHandler = new Hono().get(
  '/db',
  describeRoute({
    description: 'Query domain database',
    operationId: 'queryDb',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.object({})) } },
        description: 'OK',
      },
    },
  }),
  validator('query', z.object({ query: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
