import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  describeRoute({
    description: 'Get a summary of transactions for a given price guide',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Get a summary of transactions for a given price guide',
    tags: ['priceguide'],
  }),
  validator('param', v.object({ id: v.string() })),
  validator(
    'query',
    v.object({
      number_of_months: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '3',
        ),
        v.metadata({ default: 3 }),
      ),
      condition: v.optional(v.string(), 'used'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
