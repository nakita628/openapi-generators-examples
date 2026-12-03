import { t, type UnwrapSchema } from 'elysia'

export const CartGiftcardListJsonModel = {
  CartGiftcardListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    store_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,code,name' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
} as const

export type CartGiftcardListJsonModel = {
  [k in keyof typeof CartGiftcardListJsonModel]: UnwrapSchema<(typeof CartGiftcardListJsonModel)[k]>
}
