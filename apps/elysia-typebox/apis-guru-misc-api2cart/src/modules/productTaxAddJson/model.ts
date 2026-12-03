import { t, type UnwrapSchema } from 'elysia'

export const ProductTaxAddJsonModel = {
  ProductTaxAddResponse200: t.Object({
    result: t.Optional(t.Object({ tax_class_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductTaxAddJsonModel = {
  [k in keyof typeof ProductTaxAddJsonModel]: UnwrapSchema<(typeof ProductTaxAddJsonModel)[k]>
}
