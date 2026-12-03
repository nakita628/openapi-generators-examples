import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    ['failed', 'total', 'transactions'].every((key) => key in input),
                  ),
                ),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        type: Schema.String.annotate({ description: 'type of the transaction (default: unknown)' }),
        value: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'value of the transaction' }),
        wording: Schema.String.annotate({ description: 'label of the transaction' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
