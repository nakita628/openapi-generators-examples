import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const answerCallbackQueryHandler = new Hono().post(
  '/answerCallbackQuery',
  sValidator(
    'json',
    z.object({
      cache_time: z
        .int()
        .default(0)
        .meta({
          description:
            'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
        })
        .exactOptional(),
      callback_query_id: z
        .string()
        .meta({ description: 'Unique identifier for the query to be answered' }),
      show_alert: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
        })
        .exactOptional(),
    }),
  ),
  sValidator(
    'form',
    z.object({
      cache_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({
          description:
            'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
        })
        .exactOptional(),
      callback_query_id: z
        .string()
        .meta({ description: 'Unique identifier for the query to be answered' }),
      show_alert: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
