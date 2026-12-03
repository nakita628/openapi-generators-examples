import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  describeRoute({
    summary: 'anyOf With Type',
    description:
      "AnyOf's with a top level type parameter should not render that type outside of their options",
    responses: { '204': { description: 'Provides no response body' } },
  }),
  validator('json', v.partial(v.object({ event: v.union([v.string(), v.string()]) }))),
  (c) => { throw new Error('Not implemented') },
)
