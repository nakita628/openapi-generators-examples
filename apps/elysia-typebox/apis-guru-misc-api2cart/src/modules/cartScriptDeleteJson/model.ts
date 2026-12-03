import { t, type UnwrapSchema } from 'elysia'

export const CartScriptDeleteJsonModel = {
  CartScriptDeleteQuery: t.Object({ id: t.String(), store_id: t.Optional(t.String()) }),
  CartScriptDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartScriptDeleteJsonModel = {
  [k in keyof typeof CartScriptDeleteJsonModel]: UnwrapSchema<(typeof CartScriptDeleteJsonModel)[k]>
}
