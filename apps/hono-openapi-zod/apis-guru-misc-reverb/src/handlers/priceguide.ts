import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  describeRoute({
    description: 'Get a summary of transactions for a given price guide',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Get a summary of transactions for a given price guide',
    tags: ['priceguide'],
  }),
  validator('param', z.object({ id: z.string() })),
  validator(
    'query',
    z.object({
      number_of_months: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(3)
        .exactOptional(),
      condition: z.string().default('used').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
