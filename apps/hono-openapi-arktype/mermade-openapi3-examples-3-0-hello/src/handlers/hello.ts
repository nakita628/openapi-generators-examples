import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const helloHandler = new Hono().get(
  '/hello',
  describeRoute({
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type('string')) } },
      },
    },
  }),
  validator('query', type({ name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
