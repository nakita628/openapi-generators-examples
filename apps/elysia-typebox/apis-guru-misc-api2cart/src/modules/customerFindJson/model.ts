import { t, type UnwrapSchema } from 'elysia'

export const CustomerFindJsonModel = {
  CustomerFindQuery: t.Object({
    find_value: t.String(),
    find_where: t.Optional(t.String({ default: 'email' })),
    find_params: t.Optional(t.String({ default: 'whole_words' })),
    store_id: t.Optional(t.String()),
  }),
  CustomerFindResponse200: t.Object({
    result: t.Optional(
      t.Object({
        email: t.Optional(t.String()),
        first_name: t.Optional(t.String()),
        id: t.Optional(t.String()),
        last_name: t.Optional(t.String()),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CustomerFindJsonModel = {
  [k in keyof typeof CustomerFindJsonModel]: UnwrapSchema<(typeof CustomerFindJsonModel)[k]>
}
