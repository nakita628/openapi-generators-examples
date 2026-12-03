import { t, type UnwrapSchema } from 'elysia'
import { CategoryStatsSchema } from '../../components/schemas'

export const CategoriesModel = {
  GET_categoriesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    category: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  GET_categoriesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_categoriesResponse200: t.Array(
    t.Object({
      category: t.String({ description: 'A category used to group emails by broad topic.' }),
    }),
  ),
  GET_categoriesResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.String(),
          message: t.String({
            description: 'A message explaining why your categories could not be retrieved.',
          }),
        }),
        { description: 'The error returned.' },
      ),
    ),
  }),
  GETCategoriesStatsQuery: t.Object({
    start_date: t.String(),
    end_date: t.Optional(t.String()),
    categories: t.String(),
    limit: t.Optional(t.Integer({ maximum: 500, default: 500 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
  }),
  GETCategoriesStatsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETCategoriesStatsResponse200: t.Array(CategoryStatsSchema),
  GETCategoriesStatsSumsQuery: t.Object({
    sort_by_metric: t.Optional(t.String({ default: 'delivered' })),
    sort_by_direction: t.Optional(t.UnionEnum(['desc', 'asc'], { default: 'desc' })),
    start_date: t.String(),
    end_date: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 5 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
  }),
  GETCategoriesStatsSumsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
} as const

export type CategoriesModel = {
  [k in keyof typeof CategoriesModel]: UnwrapSchema<(typeof CategoriesModel)[k]>
}
