import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const helloHandler = new Hono().get(
  '/hello',
  describeRoute({
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(v.string()) } },
      },
    },
  }),
  validator('query', v.object({ name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
