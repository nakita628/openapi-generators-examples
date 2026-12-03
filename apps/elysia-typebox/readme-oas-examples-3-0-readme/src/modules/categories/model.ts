import { t, type UnwrapSchema } from 'elysia'
import { CategorySchema } from '../../components/schemas'

export const CategoriesModel = {
  getCategoriesQuery: t.Object({
    perPage: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getCategoriesHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  createCategoryHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  createCategoryBody: t.Intersect([CategorySchema, t.Unknown()]),
  getCategoryParams: t.Object({ slug: t.String() }),
  getCategoryHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  updateCategoryParams: t.Object({ slug: t.String() }),
  updateCategoryHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  deleteCategoryParams: t.Object({ slug: t.String() }),
  deleteCategoryHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
  getCategoryDocsParams: t.Object({ slug: t.String() }),
  getCategoryDocsHeaders: t.Object({ 'x-readme-version': t.Optional(t.String()) }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
