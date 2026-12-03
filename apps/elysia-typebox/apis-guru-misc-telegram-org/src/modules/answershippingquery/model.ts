import { t, type UnwrapSchema } from 'elysia'
import { ShippingOptionSchema } from '../../components/schemas'

export const AnswershippingqueryModel = {
  postAnswerShippingQueryBody: t.Object({
    error_message: t.Optional(
      t.String({
        description:
          'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
      }),
    ),
    ok: t.Boolean({
      description:
        'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
    }),
    shipping_options: t.Optional(
      t.Array(ShippingOptionSchema, {
        description:
          'Required if *ok* is True. A JSON-serialized array of available shipping options.',
      }),
    ),
    shipping_query_id: t.String({ description: 'Unique identifier for the query to be answered' }),
  }),
  postAnswerShippingQueryResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type AnswershippingqueryModel = {
  [k in keyof typeof AnswershippingqueryModel]: UnwrapSchema<(typeof AnswershippingqueryModel)[k]>
}
