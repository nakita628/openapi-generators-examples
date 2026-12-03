import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      event: z
        .xor([
          z.any().meta({ description: 'oneof one' }),
          z.any().meta({ description: 'oneof two' }),
        ])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
