import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const addressHandler = new Hono().get(
  '/:address',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ description: v.string(), trap: v.boolean() }))),
          },
        },
        description: 'OK',
      },
    },
  }),
  validator('param', v.object({ address: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
