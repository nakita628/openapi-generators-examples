import { t, type UnwrapSchema } from 'elysia'

export const CustomerUpdateJsonModel = {
  CustomerUpdateQuery: t.Object({
    id: t.String(),
    group_id: t.Optional(t.String()),
    group_ids: t.Optional(t.String()),
    first_name: t.Optional(t.String()),
    last_name: t.Optional(t.String()),
    news_letter_subscription: t.Optional(t.Boolean()),
    tags: t.Optional(t.String()),
    'address_book_id_{x}': t.Optional(t.String()),
    'address_book_first_name_{x}': t.Optional(t.String()),
    'address_book_last_name_{x}': t.Optional(t.String()),
    'address_book_company_{x}': t.Optional(t.String()),
    'address_book_phone_{x}': t.Optional(t.String()),
    'address_book_address1_{x}': t.Optional(t.String()),
    'address_book_address2_{x}': t.Optional(t.String()),
    'address_book_city_{x}': t.Optional(t.String()),
    'address_book_country_{x}': t.Optional(t.String()),
    'address_book_state_{x}': t.Optional(t.String()),
    'address_book_postcode_{x}': t.Optional(t.String()),
  }),
  CustomerUpdateResponse200: t.Object({
    result: t.Optional(t.Object({ updated: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CustomerUpdateJsonModel = {
  [k in keyof typeof CustomerUpdateJsonModel]: UnwrapSchema<(typeof CustomerUpdateJsonModel)[k]>
}
