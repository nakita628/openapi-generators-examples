import { t, type UnwrapSchema } from 'elysia'
import {
  CategoryInfoSchema,
  CategoryMetricsSchema,
  CategorySubscriptionInfoSchema,
} from '../../components/schemas'

export const CategoriesModel = {
  getCategoriesImagesResponse200: t.Array(t.String()),
  getCategoriesByTeamIdParams: t.Object({ teamId: t.String() }),
  getCategoriesByTeamIdResponse200: t.Array(CategoryInfoSchema),
  postCategoriesByTeamIdParams: t.Object({ teamId: t.String() }),
  getCategoriesByTeamIdMetricsParams: t.Object({ teamId: t.String() }),
  getCategoriesByTeamIdMetricsResponse200: t.Array(CategoryMetricsSchema),
  getCategoriesByTeamIdByCategoryIdParams: t.Object({ teamId: t.String(), categoryId: t.String() }),
  putCategoriesByTeamIdByCategoryIdParams: t.Object({ teamId: t.String(), categoryId: t.String() }),
  deleteCategoriesByTeamIdByCategoryIdParams: t.Object({
    teamId: t.String(),
    categoryId: t.String(),
  }),
  getCategoriesByTeamIdByCategoryIdMetricsParams: t.Object({
    teamId: t.String(),
    categoryId: t.String(),
  }),
  getCategoriesByTeamIdByCategoryIdSubscriptionsParams: t.Object({
    teamId: t.String(),
    categoryId: t.String(),
  }),
  getCategoriesByTeamIdByCategoryIdSubscriptionsResponse200: t.Array(
    CategorySubscriptionInfoSchema,
  ),
  postCategoriesByTeamIdByCategoryIdSubscriptionsParams: t.Object({
    teamId: t.String(),
    categoryId: t.String(),
  }),
  postCategoriesByTeamIdByCategoryIdSubscriptionsBody: t.Array(CategorySubscriptionInfoSchema),
  postCategoriesByTeamIdByCategoryIdSubscriptionsResponse200: t.Array(
    CategorySubscriptionInfoSchema,
  ),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
