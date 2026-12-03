import { t, type UnwrapSchema } from 'elysia'

export const CartGiftcardCountJsonModel = {
  CartGiftcardCountQuery: t.Object({ store_id: t.Optional(t.String()) }),
  CartGiftcardCountResponse200: t.Object({
    result: t.Optional(t.Object({ gift_cards_count: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartGiftcardCountJsonModel = {
  [k in keyof typeof CartGiftcardCountJsonModel]: UnwrapSchema<
    (typeof CartGiftcardCountJsonModel)[k]
  >
}
