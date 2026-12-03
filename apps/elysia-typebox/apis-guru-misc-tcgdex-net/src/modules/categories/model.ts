import { t, type UnwrapSchema } from 'elysia'

export const CategoriesModel = {
  getCategoriesResponse200: t.Array(t.String()),
  getCategoriesByCategoryParams: t.Object({ category: t.String() }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
