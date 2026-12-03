import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categorizeHandler = new Hono().post(
  '/categorize',
  describeRoute({
    description:
      'It requires an array of transaction dictionaries. Any fields of transactions that are not required will be kept in the response. The response contains the list of transactions with two more fields: id_category and state (it indicates how the transaction has been categorized)<br><br>',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ failed: 'unknown', total: 'unknown', transactions: 'unknown' }),
            ),
          },
          failed: { examples: { response: { value: 1 } } },
          total: { examples: { response: { value: 2 } } },
          transactions: {
            examples: {
              response: {
                value: [
                  {
                    id_category: 84,
                    state: 'categorized_by_keyword',
                    type: 'card',
                    value: -14,
                    wording: 'the great restaurant  ',
                  },
                  {
                    id_category: 9998,
                    state: 'fail_categorizing',
                    type: 'card',
                    value: -14,
                    wording: 'toto',
                  },
                ],
              },
            },
          },
        },
        description: '',
      },
    },
    summary: 'categorize transactions without storing them',
    tags: ['Banks'],
  }),
  validator(
    'form',
    type({
      type: type('string').describe('type of the transaction (default: unknown)'),
      value: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('value of the transaction'),
      wording: type('string').describe('label of the transaction'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
