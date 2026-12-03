import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  describeRoute({
    summary: 'anyOf With Type',
    description:
      "AnyOf's with a top level type parameter should not render that type outside of their options",
    responses: { '204': { description: 'Provides no response body' } },
  }),
  validator('json', z.object({ event: z.union([z.string(), z.string()]).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
