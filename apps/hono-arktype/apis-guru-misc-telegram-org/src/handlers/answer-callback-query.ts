import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const answerCallbackQueryHandler = new Hono().post(
  '/answerCallbackQuery',
  sValidator(
    'json',
    type({
      'cache_time?': type('number.integer').describe(
        'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
      ),
      callback_query_id: type('string').describe('Unique identifier for the query to be answered'),
      'show_alert?': type('boolean').describe(
        'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
      ),
      'text?': type('string').describe(
        'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
      ),
      'url?': type('string').describe(
        "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
      ),
    }),
  ),
  sValidator(
    'form',
    type({
      'cache_time?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
        ),
      callback_query_id: type('string').describe('Unique identifier for the query to be answered'),
      'show_alert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
        ),
      'text?': type('string').describe(
        'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
      ),
      'url?': type('string').describe(
        "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
