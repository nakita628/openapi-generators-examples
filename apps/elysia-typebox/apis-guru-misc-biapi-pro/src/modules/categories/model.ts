import { t, type UnwrapSchema } from 'elysia'
import { CategorySchema } from '../../components/schemas'

export const CategoriesModel = {
  getCategoriesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getCategoriesResponse200: t.Object({
    categories: t.Array(CategorySchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  postCategoriesKeywordsQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteCategoriesKeywordsById_keywordParams: t.Object({
    id_keyword: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteCategoriesKeywordsById_keywordQuery: t.Object({ expand: t.Optional(t.String()) }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
