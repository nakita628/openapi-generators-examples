import { t, type UnwrapSchema } from 'elysia'

export const AnswercallbackqueryModel = {
  postAnswerCallbackQueryBody: t.Object({
    cache_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
        default: 0,
      }),
    ),
    callback_query_id: t.String({ description: 'Unique identifier for the query to be answered' }),
    show_alert: t.Optional(
      t.Boolean({
        description:
          'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
        default: false,
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
      }),
    ),
  }),
  postAnswerCallbackQueryResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type AnswercallbackqueryModel = {
  [k in keyof typeof AnswercallbackqueryModel]: UnwrapSchema<(typeof AnswercallbackqueryModel)[k]>
}
