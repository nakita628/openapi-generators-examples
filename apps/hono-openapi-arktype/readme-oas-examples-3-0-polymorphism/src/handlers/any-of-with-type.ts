import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  describeRoute({
    summary: 'anyOf With Type',
    description:
      "AnyOf's with a top level type parameter should not render that type outside of their options",
    responses: { '204': { description: 'Provides no response body' } },
  }),
  validator('json', type({ 'event?': 'string | string' })),
  (c) => { throw new Error('Not implemented') },
)
