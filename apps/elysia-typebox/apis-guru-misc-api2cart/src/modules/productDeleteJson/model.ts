import { t, type UnwrapSchema } from 'elysia'

export const ProductDeleteJsonModel = {
  ProductDeleteQuery: t.Object({ id: t.String() }),
  ProductDeleteResponse200: t.Object({
    result: t.Optional(
      t.Object({ delete_items: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductDeleteJsonModel = {
  [k in keyof typeof ProductDeleteJsonModel]: UnwrapSchema<(typeof ProductDeleteJsonModel)[k]>
}
