import { t, type UnwrapSchema } from 'elysia'

export const CartGiftcardAddJsonModel = {
  CartGiftcardAddQuery: t.Object({
    amount: t.Number(),
    code: t.Optional(t.String()),
    owner_email: t.Optional(t.String()),
    recipient_email: t.Optional(t.String()),
  }),
  CartGiftcardAddResponse200: t.Object({
    result: t.Optional(t.Object({ code: t.Optional(t.String()), id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartGiftcardAddJsonModel = {
  [k in keyof typeof CartGiftcardAddJsonModel]: UnwrapSchema<(typeof CartGiftcardAddJsonModel)[k]>
}
