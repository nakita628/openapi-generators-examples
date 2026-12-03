import { t, type UnwrapSchema } from 'elysia'
import {
  BaseSearchParamsWithoutQuerySchema,
  CursorSchema,
  IndexSettingsAsSearchParamsSchema,
  SearchParamsAllowReRankingSchema,
  SearchParamsQuerySchema,
} from '../../components/schemas'

export const BrowseobjectsModel = {
  browseObjectsQuery: t.Object({
    indexName: t.String(),
    browseParams: t.Intersect([
      t.Intersect(
        [
          t.Intersect([SearchParamsQuerySchema, BaseSearchParamsWithoutQuerySchema]),
          IndexSettingsAsSearchParamsSchema,
          SearchParamsAllowReRankingSchema,
        ],
        {
          title: 'Search parameters as object',
          description:
            'Each parameter value, including the `query` must not be larger than 512 bytes.',
        },
      ),
      CursorSchema,
    ]),
  }),
} as const

export type BrowseobjectsModel = {
  [k in keyof typeof BrowseobjectsModel]: UnwrapSchema<(typeof BrowseobjectsModel)[k]>
}
