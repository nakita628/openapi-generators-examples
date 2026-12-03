import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const forexHandler = new Hono().get(
  '/forex/v1/exchanges',
  describeRoute({
    description:
      'Global foreign exchange (FX) trading venues and market infrastructure, including electronic trading platforms, banks, and other institutions facilitating currency pair trading worldwide.',
    operationId: 'get_forex_v1_exchanges',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              count: 1,
              request_id: 1,
              results: [{ id: '48', name: 'Currency Banks 1', type: 'exchange' }],
              status: 'OK',
            },
            schema: resolver(
              type({
                'next_url?': type('string').describe(
                  'If present, this value can be used to fetch the next page.',
                ),
                request_id: type('string').describe('A request id assigned by the server.'),
                results: type(
                  type({
                    id: type('string').describe(
                      'Numeric identifier for the forex trading venue or institution.',
                    ),
                    name: type('string').describe(
                      'Full name of the foreign exchange trading venue, platform, or financial institution.',
                    ),
                    type: type('string').describe(
                      "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
                    ),
                  }),
                )
                  .array()
                  .describe('The results for this request.'),
                status: type("'OK'").describe("The status of this request's response."),
              }),
            ),
          },
          'application/vnd.apache.arrow.file': {
            schema: {
              description:
                "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
            },
          },
        },
        description: 'A list of results.',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                error: type('string').describe('A message describing the source of the error.'),
                request_id: type('string').describe('A request id assigned by the server.'),
                status: type("'ERROR'").describe("The status of this request's response."),
              }),
            ),
          },
        },
        description: 'An error message.',
      },
    },
    tags: ['global_forex'],
  }),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
