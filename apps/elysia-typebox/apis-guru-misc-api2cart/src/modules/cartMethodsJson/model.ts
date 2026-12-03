import { t, type UnwrapSchema } from 'elysia'

export const CartMethodsJsonModel = {
  CartMethodsResponse200: t.Object({
    result: t.Optional(t.Object({ method: t.Optional(t.Array(t.String())) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartMethodsJsonModel = {
  [k in keyof typeof CartMethodsJsonModel]: UnwrapSchema<(typeof CartMethodsJsonModel)[k]>
}
