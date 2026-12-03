import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const answerPreCheckoutQueryHandler = new Hono().post(
  '/answerPreCheckoutQuery',
  sValidator(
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
  sValidator(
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
