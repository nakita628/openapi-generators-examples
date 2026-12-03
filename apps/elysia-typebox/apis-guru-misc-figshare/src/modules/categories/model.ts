import { t, type UnwrapSchema } from 'elysia'
import { CategorySchema } from '../../components/schemas'

export const CategoriesModel = { categories_listResponse200: t.Array(CategorySchema) } as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
