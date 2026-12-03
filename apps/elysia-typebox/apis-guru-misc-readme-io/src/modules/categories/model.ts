import { t, type UnwrapSchema } from 'elysia'

export const CategoriesModel = {
  getCategoryParams: t.Object({ slug: t.String() }),
  getCategoryHeaders: t.Object({ 'x-readme-version': t.String() }),
  getCategoryDocsParams: t.Object({ slug: t.String() }),
  getCategoryDocsHeaders: t.Object({ 'x-readme-version': t.String() }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
