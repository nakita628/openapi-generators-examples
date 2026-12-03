import { t, type UnwrapSchema } from 'elysia'

export const CartBridgeJsonModel = {
  CartBridgeResponse200: t.Object({
    result: t.Optional(
      t.Object({ bridge: t.Optional(t.String()), store_key: t.Optional(t.String()) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartBridgeJsonModel = {
  [k in keyof typeof CartBridgeJsonModel]: UnwrapSchema<(typeof CartBridgeJsonModel)[k]>
}
