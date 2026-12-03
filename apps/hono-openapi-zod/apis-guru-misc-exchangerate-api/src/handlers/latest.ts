import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                base: z
                  .string()
                  .meta({
                    description: 'The currency code you supplied as base in your request',
                    examples: ['USD'],
                  })
                  .exactOptional(),
                date: z
                  .string()
                  .meta({ description: 'The date these exchange rates are for' })
                  .exactOptional(),
                rates: z
                  .record(z.string(), z.number())
                  .meta({
                    description: 'Each supported currency code in terms of the base currency',
                  })
                  .exactOptional(),
                time_last_updated: z
                  .int()
                  .meta({
                    description: 'The epoch time this set of exchange rates was generated',
                    examples: [1556293443],
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Successful response',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error_type: z.string().exactOptional(),
                result: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'Currency code not supported',
      },
    },
    summary: 'Returns latest exchange rates in parameter-supplied base currency.',
  }),
  validator('param', z.object({ base_currency: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
