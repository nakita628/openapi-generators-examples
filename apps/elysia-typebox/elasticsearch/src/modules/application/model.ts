import { t, type UnwrapSchema } from 'elysia'
import {
  TypesResultSchema,
  SearchApplicationTypesAnalyticsCollectionSchema,
  SearchApplicationTypesSearchApplicationSchema,
} from '../../components/schemas'

export const ApplicationModel = {
  searchApplicationGetParams: t.Object({ name: t.String() }),
  searchApplicationPutParams: t.Object({ name: t.String() }),
  searchApplicationPutQuery: t.Object({ create: t.Optional(t.Boolean({ default: false })) }),
  searchApplicationPutResponse200: t.Object({ result: TypesResultSchema }),
  searchApplicationDeleteParams: t.Object({ name: t.String() }),
  searchApplicationGetBehavioralAnalytics1Params: t.Object({
    collection_name: t.Array(t.String()),
  }),
  searchApplicationGetBehavioralAnalytics1Response200: t.Record(
    t.String(),
    SearchApplicationTypesAnalyticsCollectionSchema,
  ),
  searchApplicationPutBehavioralAnalyticsParams: t.Object({ collection_name: t.String() }),
  searchApplicationDeleteBehavioralAnalyticsParams: t.Object({ collection_name: t.String() }),
  searchApplicationGetBehavioralAnalyticsResponse200: t.Record(
    t.String(),
    SearchApplicationTypesAnalyticsCollectionSchema,
  ),
  searchApplicationListQuery: t.Object({
    q: t.Optional(t.String()),
    from: t.Optional(t.Number({ default: 0 })),
    size: t.Optional(t.Number()),
  }),
  searchApplicationListResponse200: t.Object({
    count: t.Number(),
    results: t.Array(SearchApplicationTypesSearchApplicationSchema),
  }),
  searchApplicationPostBehavioralAnalyticsEventParams: t.Object({
    collection_name: t.String(),
    event_type: t.UnionEnum(['page_view', 'search', 'search_click'], { default: undefined }),
  }),
  searchApplicationPostBehavioralAnalyticsEventQuery: t.Object({ debug: t.Optional(t.Boolean()) }),
  searchApplicationPostBehavioralAnalyticsEventBody: t.Object({}),
  searchApplicationPostBehavioralAnalyticsEventResponse200: t.Object({
    accepted: t.Boolean(),
    event: t.Optional(t.Object({})),
  }),
  searchApplicationRenderQueryParams: t.Object({ name: t.String() }),
  searchApplicationRenderQueryBody: t.Object({
    params: t.Optional(t.Record(t.String(), t.Object({}))),
  }),
  searchApplicationRenderQueryResponse200: t.Object({}),
  searchApplicationSearchParams: t.Object({ name: t.String() }),
  searchApplicationSearchQuery: t.Object({ typed_keys: t.Optional(t.Boolean({ default: false })) }),
  searchApplicationSearchBody: t.Object({
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Query parameters specific to this request, which will override any defaults specified in the template.',
      }),
    ),
  }),
  searchApplicationSearch1Params: t.Object({ name: t.String() }),
  searchApplicationSearch1Query: t.Object({
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  searchApplicationSearch1Body: t.Object({
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Query parameters specific to this request, which will override any defaults specified in the template.',
      }),
    ),
  }),
} as const

export type ApplicationModel = {
  [k in keyof typeof ApplicationModel]: UnwrapSchema<(typeof ApplicationModel)[k]>
}
