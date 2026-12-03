import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  base: v.pipe(
                    v.string(),
                    v.description('The currency code you supplied as base in your request'),
                    v.metadata({ examples: ['USD'] }),
                  ),
                  date: v.pipe(v.string(), v.description('The date these exchange rates are for')),
                  rates: v.pipe(
                    v.record(v.string(), v.number()),
                    v.description('Each supported currency code in terms of the base currency'),
                  ),
                  time_last_updated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The epoch time this set of exchange rates was generated'),
                    v.metadata({ examples: [1556293443] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Successful response',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ error_type: v.string(), result: v.string() }))),
          },
        },
        description: 'Currency code not supported',
      },
    },
    summary: 'Returns latest exchange rates in parameter-supplied base currency.',
  }),
  validator('param', v.object({ base_currency: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
