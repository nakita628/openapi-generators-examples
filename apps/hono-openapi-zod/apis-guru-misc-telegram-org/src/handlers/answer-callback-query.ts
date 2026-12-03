import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const answerCallbackQueryHandler = new Hono().post(
  '/answerCallbackQuery',
  describeRoute({
    description:
      'Use this method to send answers to callback queries sent from [inline keyboards](/bots#inline-keyboards-and-on-the-fly-updating). The answer will be displayed to the user as a notification at the top of the chat screen or as an alert. On success, *True* is returned.\n\nAlternatively, the user can be redirected to the specified Game URL. For this option to work, you must first create a game for your bot via [@Botfather](https://t.me/botfather) and accept the terms. Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#answercallbackquery' },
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
  validator(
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
