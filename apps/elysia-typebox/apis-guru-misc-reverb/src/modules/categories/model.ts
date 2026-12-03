import { t, type UnwrapSchema } from 'elysia'

export const CategoriesModel = {
  getCategoriesByProduct_typeByCategoryParams: t.Object({
    product_type: t.String(),
    category: t.String(),
  }),
  getCategoriesByProduct_typeParams: t.Object({ product_type: t.String() }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
