import { t, type UnwrapSchema } from 'elysia'

export const AnswerprecheckoutqueryModel = {
  postAnswerPreCheckoutQueryBody: t.Object({
    error_message: t.Optional(
      t.String({
        description:
          'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
      }),
    ),
    ok: t.Boolean({
      description:
        'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
    }),
    pre_checkout_query_id: t.String({
      description: 'Unique identifier for the query to be answered',
    }),
  }),
  postAnswerPreCheckoutQueryResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type AnswerprecheckoutqueryModel = {
  [k in keyof typeof AnswerprecheckoutqueryModel]: UnwrapSchema<
    (typeof AnswerprecheckoutqueryModel)[k]
  >
}
