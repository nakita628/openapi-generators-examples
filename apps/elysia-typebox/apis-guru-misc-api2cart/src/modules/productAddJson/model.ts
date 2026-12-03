import { t, type UnwrapSchema } from 'elysia'

export const ProductAddJsonModel = {
  ProductAddResponse200: t.Object({
    result: t.Optional(t.Object({ product_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductAddJsonModel = {
  [k in keyof typeof ProductAddJsonModel]: UnwrapSchema<(typeof ProductAddJsonModel)[k]>
}
