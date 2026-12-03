import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const answerPreCheckoutQueryHandler = new Hono().post(
  '/answerPreCheckoutQuery',
  sValidator(
    'json',
    type({
      'error_message?': type('string').describe(
        'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
      ),
      ok: type('boolean').describe(
        'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
      ),
      pre_checkout_query_id: type('string').describe(
        'Unique identifier for the query to be answered',
      ),
    }),
  ),
  sValidator(
    'form',
    type({
      'error_message?': type('string').describe(
        'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
      ),
      ok: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
        ),
      pre_checkout_query_id: type('string').describe(
        'Unique identifier for the query to be answered',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
