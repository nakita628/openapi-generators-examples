import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const dbHandler = new Hono().get(
  '/db',
  describeRoute({
    description: 'Query domain database',
    operationId: 'queryDb',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: 'OK' },
    },
  }),
  validator('query', type({ query: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
