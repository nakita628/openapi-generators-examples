import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, ShippingOptionSchema } from '../components'

export const answerShippingQueryHandler = new Hono().post(
  '/answerShippingQuery',
  describeRoute({
    description:
      'If you sent an invoice requesting a shipping address and the parameter *is\\_flexible* was specified, the Bot API will send an [Update](https://core.telegram.org/bots/api/#update) with a *shipping\\_query* field to the bot. Use this method to reply to shipping queries. On success, True is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#answershippingquery' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: '',
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        error_message: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
          }),
        ),
        ok: Schema.Boolean.annotate({
          description:
            'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
        }),
        shipping_options: Schema.optionalKey(
          Schema.Array(ShippingOptionSchema).annotate({
            description:
              'Required if *ok* is True. A JSON-serialized array of available shipping options.',
          }),
        ),
        shipping_query_id: Schema.String.annotate({
          description: 'Unique identifier for the query to be answered',
        }),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        error_message: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
          }),
        ),
        ok: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
          }),
        shipping_options: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'Shipping option identifier' }),
                  prices: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                            .annotate({
                              description:
                                'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
                            }),
                          label: Schema.String.annotate({ description: 'Portion label' }),
                        }).annotate({
                          description:
                            'This object represents a portion of the price for goods or services.',
                          jsonSchemaExternalDocs: {
                            url: 'https://core.telegram.org/bots/api/#labeledprice',
                          },
                        }),
                      ),
                    ),
                  ).annotate({ description: 'List of price portions' }),
                  title: Schema.String.annotate({ description: 'Option title' }),
                }).annotate({
                  description: 'This object represents one shipping option.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#shippingoption',
                  },
                }),
              ),
            ),
          ).annotate({
            description:
              'Required if *ok* is True. A JSON-serialized array of available shipping options.',
          }),
        ),
        shipping_query_id: Schema.String.annotate({
          description: 'Unique identifier for the query to be answered',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
