import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const answerCallbackQueryHandler = new Hono().post(
  '/answerCallbackQuery',
  sValidator(
    'json',
    v.object({
      cache_time: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description(
          'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
        ),
      ),
      callback_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the query to be answered'),
      ),
      show_alert: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
        ),
      ),
      text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
          ),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
          ),
        ),
      ),
    }),
  ),
  sValidator(
    'form',
    v.object({
      cache_time: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.description(
          'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
        ),
        v.metadata({ default: 0 }),
      ),
      callback_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the query to be answered'),
      ),
      show_alert: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
        ),
      ),
      text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
          ),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
