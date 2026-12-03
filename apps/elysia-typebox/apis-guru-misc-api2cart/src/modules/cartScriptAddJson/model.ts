import { t, type UnwrapSchema } from 'elysia'

export const CartScriptAddJsonModel = {
  CartScriptAddQuery: t.Object({
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    html: t.Optional(t.String()),
    src: t.Optional(t.String()),
    load_method: t.Optional(t.String()),
    scope: t.Optional(t.String({ default: 'storefront' })),
    store_id: t.Optional(t.String()),
  }),
  CartScriptAddResponse200: t.Object({
    result: t.Optional(t.Object({ script_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartScriptAddJsonModel = {
  [k in keyof typeof CartScriptAddJsonModel]: UnwrapSchema<(typeof CartScriptAddJsonModel)[k]>
}
