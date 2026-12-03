import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(type({ ok: 'boolean', result: 'boolean' })) },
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
    type({
      'error_message?': type('string').describe(
        'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
      ),
      ok: type('boolean').describe(
        'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
      ),
      'shipping_options?': type(ShippingOptionSchema)
        .array()
        .describe(
          'Required if *ok* is True. A JSON-serialized array of available shipping options.',
        ),
      shipping_query_id: type('string').describe('Unique identifier for the query to be answered'),
    }),
  ),
  validator(
    'form',
    type({
      'error_message?': type('string').describe(
        'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
      ),
      ok: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
        ),
      'shipping_options?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Shipping option identifier'),
              prices: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      amount: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe(
                          'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
                        ),
                      label: type('string').describe('Portion label'),
                    }).describe(
                      'This object represents a portion of the price for goods or services.',
                    ),
                  ).array(),
                )
                .describe('List of price portions'),
              title: type('string').describe('Option title'),
            }).describe('This object represents one shipping option.'),
          ).array(),
        )
        .describe(
          'Required if *ok* is True. A JSON-serialized array of available shipping options.',
        ),
      shipping_query_id: type('string').describe('Unique identifier for the query to be answered'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
