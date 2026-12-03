import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  describeRoute({
    summary: 'One Of With Type',
    description:
      "OneOf's with a top level type parameter should not render that type outside of their options",
    responses: { '204': { description: 'Provides no response body' } },
  }),
  validator(
    'json',
    type({
      'event?': type(type('unknown').describe('oneof one')).or(
        type('unknown').describe('oneof two'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
