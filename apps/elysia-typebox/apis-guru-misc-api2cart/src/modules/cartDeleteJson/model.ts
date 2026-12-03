import { t, type UnwrapSchema } from 'elysia'

export const CartDeleteJsonModel = {
  CartDeleteQuery: t.Object({ delete_bridge: t.Optional(t.Boolean({ default: true })) }),
  CartDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ store: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartDeleteJsonModel = {
  [k in keyof typeof CartDeleteJsonModel]: UnwrapSchema<(typeof CartDeleteJsonModel)[k]>
}
