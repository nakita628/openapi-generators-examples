import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const answerPreCheckoutQueryHandler = new Hono().post(
  '/answerPreCheckoutQuery',
  describeRoute({
    description:
      'Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an [Update](https://core.telegram.org/bots/api/#update) with the field *pre\\_checkout\\_query*. Use this method to respond to such pre-checkout queries. On success, True is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#answerprecheckoutquery' },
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
            'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
        })
        .exactOptional(),
      ok: z
        .boolean()
        .meta({
          description:
            'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
        }),
      pre_checkout_query_id: z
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
            'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
        })
        .exactOptional(),
      ok: z
        .stringbool()
        .meta({
          description:
            'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
        }),
      pre_checkout_query_id: z
        .string()
        .meta({ description: 'Unique identifier for the query to be answered' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
