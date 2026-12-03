import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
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
    z.object({
      error_message: z
        .string()
        .meta({
          description:
            'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
        })
        .exactOptional(),
      ok: z
        .boolean()
        .meta({
          description:
            'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
        }),
      shipping_options: z
        .array(ShippingOptionSchema)
        .meta({
          description:
            'Required if *ok* is True. A JSON-serialized array of available shipping options.',
        })
        .exactOptional(),
      shipping_query_id: z
        .string()
        .meta({ description: 'Unique identifier for the query to be answered' }),
    }),
  ),
  validator(
    'form',
    z.object({
      error_message: z
        .string()
        .meta({
          description:
            'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
        })
        .exactOptional(),
      ok: z
        .stringbool()
        .meta({
          description:
            'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
        }),
      shipping_options: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                id: z.string().meta({ description: 'Shipping option identifier' }),
                prices: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .object({
                          amount: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .meta({
                              description:
                                'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
                            }),
                          label: z.string().meta({ description: 'Portion label' }),
                        })
                        .meta({
                          description:
                            'This object represents a portion of the price for goods or services.',
                          externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
                        }),
                    ),
                  )
                  .meta({ description: 'List of price portions' }),
                title: z.string().meta({ description: 'Option title' }),
              })
              .meta({
                description: 'This object represents one shipping option.',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' },
              }),
          ),
        )
        .meta({
          description:
            'Required if *ok* is True. A JSON-serialized array of available shipping options.',
        })
        .exactOptional(),
      shipping_query_id: z
        .string()
        .meta({ description: 'Unique identifier for the query to be answered' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
