import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const answerPreCheckoutQueryHandler = new Hono().post(
  '/answerPreCheckoutQuery',
  sValidator(
    'json',
    v.object({
      error_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
          ),
        ),
      ),
      ok: v.pipe(
        v.boolean(),
        v.description(
          'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
        ),
      ),
      pre_checkout_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the query to be answered'),
      ),
    }),
  ),
  sValidator(
    'form',
    v.object({
      error_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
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
          'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
        ),
      ),
      pre_checkout_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the query to be answered'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
