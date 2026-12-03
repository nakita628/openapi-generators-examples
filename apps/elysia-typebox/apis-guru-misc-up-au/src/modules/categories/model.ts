import { t, type UnwrapSchema } from 'elysia'

export const CategoriesModel = {
  getCategoriesQuery: t.Object({ 'filter[parent]': t.Optional(t.String()) }),
  getCategoriesByIdParams: t.Object({ id: t.String() }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
