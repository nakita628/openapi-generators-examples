import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .looseObject({})
                .refine((val) => ['failed', 'total', 'transactions'].every((key) => key in val)),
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
    z.object({
      type: z.string().meta({ description: 'type of the transaction (default: unknown)' }),
      value: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'value of the transaction' }),
      wording: z.string().meta({ description: 'label of the transaction' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
