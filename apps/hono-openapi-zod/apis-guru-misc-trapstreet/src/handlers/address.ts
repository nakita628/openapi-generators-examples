import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const addressHandler = new Hono().get(
  '/:address',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                description: z.string().exactOptional(),
                trap: z.boolean().exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
  }),
  validator('param', z.object({ address: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
