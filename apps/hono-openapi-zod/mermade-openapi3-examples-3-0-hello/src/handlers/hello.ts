import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const helloHandler = new Hono().get(
  '/hello',
  describeRoute({
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(z.string()) } },
      },
    },
  }),
  validator('query', z.object({ name: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
