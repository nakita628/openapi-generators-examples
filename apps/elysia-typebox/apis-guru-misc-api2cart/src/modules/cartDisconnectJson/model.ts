import { t, type UnwrapSchema } from 'elysia'

export const CartDisconnectJsonModel = {
  CartDisconnectQuery: t.Object({ delete_bridge: t.Optional(t.Boolean({ default: false })) }),
  CartDisconnectResponse200: t.Object({
    result: t.Optional(t.Object({ connection: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartDisconnectJsonModel = {
  [k in keyof typeof CartDisconnectJsonModel]: UnwrapSchema<(typeof CartDisconnectJsonModel)[k]>
}
