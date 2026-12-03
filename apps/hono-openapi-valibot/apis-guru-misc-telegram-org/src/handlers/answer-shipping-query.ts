import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.optional(v.boolean(), true),
              }),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    v.object({
      error_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
          ),
        ),
      ),
      ok: v.pipe(
        v.boolean(),
        v.description(
          'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
        ),
      ),
      shipping_options: v.optional(
        v.pipe(
          v.array(ShippingOptionSchema),
          v.description(
            'Required if *ok* is True. A JSON-serialized array of available shipping options.',
          ),
        ),
      ),
      shipping_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the query to be answered'),
      ),
    }),
  ),
  validator(
    'form',
    v.object({
      error_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
          ),
        ),
      ),
      ok: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
        ),
      ),
      shipping_options: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  id: v.pipe(v.string(), v.description('Shipping option identifier')),
                  prices: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.object({
                            amount: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.description(
                                'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
                              ),
                            ),
                            label: v.pipe(v.string(), v.description('Portion label')),
                          }),
                          v.description(
                            'This object represents a portion of the price for goods or services.',
                          ),
                          v.metadata({
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#labeledprice',
                            },
                          }),
                        ),
                      ),
                    ),
                    v.description('List of price portions'),
                  ),
                  title: v.pipe(v.string(), v.description('Option title')),
                }),
                v.description('This object represents one shipping option.'),
                v.metadata({
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' },
                }),
              ),
            ),
          ),
          v.description(
            'Required if *ok* is True. A JSON-serialized array of available shipping options.',
          ),
        ),
      ),
      shipping_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the query to be answered'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
