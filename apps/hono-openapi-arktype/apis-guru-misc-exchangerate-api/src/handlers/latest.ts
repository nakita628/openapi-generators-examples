import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'base?': type('string').describe(
                  'The currency code you supplied as base in your request',
                ),
                'date?': type('string').describe('The date these exchange rates are for'),
                'rates?': type({ '[string]': 'number' }).describe(
                  'Each supported currency code in terms of the base currency',
                ),
                'time_last_updated?': type('number.integer').describe(
                  'The epoch time this set of exchange rates was generated',
                ),
              }),
            ),
          },
        },
        description: 'Successful response',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(type({ 'error_type?': 'string', 'result?': 'string' })),
          },
        },
        description: 'Currency code not supported',
      },
    },
    summary: 'Returns latest exchange rates in parameter-supplied base currency.',
  }),
  validator('param', type({ base_currency: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
