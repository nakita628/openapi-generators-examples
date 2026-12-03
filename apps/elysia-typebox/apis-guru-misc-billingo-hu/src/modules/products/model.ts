import { t, type UnwrapSchema } from 'elysia'

export const ProductsModel = {
  ListProductQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: '1' })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
  }),
  GetProductParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UpdateProductParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  DeleteProductParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}
