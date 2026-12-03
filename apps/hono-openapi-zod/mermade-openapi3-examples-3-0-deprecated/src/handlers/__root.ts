import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({ deprecated: true, responses: { '200': { description: 'OK' } } }),
  validator('query', z.object({ test: z.string().meta({ deprecated: true }).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
