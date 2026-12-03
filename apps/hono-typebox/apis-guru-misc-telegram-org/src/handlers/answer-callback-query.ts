import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const answerCallbackQueryHandler = new Hono().post(
  '/answerCallbackQuery',
  tbValidator(
    'json',
    Type.Object({
      cache_time: Type.Optional(
        Type.Integer({
          description:
            'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
          default: 0,
        }),
      ),
      callback_query_id: Type.String({
        description: 'Unique identifier for the query to be answered',
      }),
      show_alert: Type.Optional(
        Type.Boolean({
          description:
            'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
          default: false,
        }),
      ),
      text: Type.Optional(
        Type.String({
          description:
            'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
        }),
      ),
      url: Type.Optional(
        Type.String({
          description:
            "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
        }),
      ),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      cache_time: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      callback_query_id: Type.String({
        description: 'Unique identifier for the query to be answered',
      }),
      show_alert: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      text: Type.Optional(
        Type.String({
          description:
            'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
        }),
      ),
      url: Type.Optional(
        Type.String({
          description:
            "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
