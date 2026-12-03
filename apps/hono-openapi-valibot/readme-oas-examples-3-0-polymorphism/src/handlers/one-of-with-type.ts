import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        event: v.union([
          v.pipe(v.any(), v.description('oneof one')),
          v.pipe(v.any(), v.description('oneof two')),
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
