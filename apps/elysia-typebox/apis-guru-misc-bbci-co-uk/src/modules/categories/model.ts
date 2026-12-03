import { t, type UnwrapSchema } from 'elysia'

export const CategoriesModel = {
  Get_Categories_Query: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
  }),
  GetSubCategoriesParams: t.Object({ category: t.String() }),
  GetSubCategoriesQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
  }),
  GetEpisodesByCategoryParams: t.Object({ category: t.String() }),
  GetEpisodesByCategoryQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    sort: t.Optional(t.UnionEnum(['recent', 'popular'], { default: undefined })),
  }),
  GetHighlightsByCategoryParams: t.Object({ category: t.String() }),
  GetHighlightsByCategoryQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    mixin: t.Optional(t.UnionEnum(['live', 'promotions'], { default: undefined })),
  }),
  GetProgrammesByCategoryParams: t.Object({ category: t.String() }),
  GetProgrammesByCategoryQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
