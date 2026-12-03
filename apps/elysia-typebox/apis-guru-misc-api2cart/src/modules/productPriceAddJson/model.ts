import { t, type UnwrapSchema } from 'elysia'

export const ProductPriceAddJsonModel = {
  ProductPriceAddResponse200: t.Object({
    result: t.Optional(t.Object({ status: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductPriceAddJsonModel = {
  [k in keyof typeof ProductPriceAddJsonModel]: UnwrapSchema<(typeof ProductPriceAddJsonModel)[k]>
}
