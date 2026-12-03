import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalMsearchRequestItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
} from '../../components/schemas'

export const MsearchModel = {
  msearchQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    index: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    max_concurrent_searches: t.Optional(t.Number()),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    pre_filter_shard_size: t.Optional(t.Number()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    typed_keys: t.Optional(t.Boolean()),
  }),
  msearchBody: t.Array(GlobalMsearchRequestItemSchema),
  msearch1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    index: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    max_concurrent_searches: t.Optional(t.Number()),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    pre_filter_shard_size: t.Optional(t.Number()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    typed_keys: t.Optional(t.Boolean()),
  }),
  msearch1Body: t.Array(GlobalMsearchRequestItemSchema),
  msearch2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  msearch2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    index: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    max_concurrent_searches: t.Optional(t.Number()),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    pre_filter_shard_size: t.Optional(t.Number()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    typed_keys: t.Optional(t.Boolean()),
  }),
  msearch2Body: t.Array(GlobalMsearchRequestItemSchema),
  msearch3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  msearch3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean()),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_throttled: t.Optional(t.Boolean({ default: false })),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_named_queries_score: t.Optional(t.Boolean({ default: false })),
    index: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    max_concurrent_searches: t.Optional(t.Number()),
    max_concurrent_shard_requests: t.Optional(t.Number({ default: 5 })),
    pre_filter_shard_size: t.Optional(t.Number()),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    typed_keys: t.Optional(t.Boolean()),
  }),
  msearch3Body: t.Array(GlobalMsearchRequestItemSchema),
  msearchTemplateQuery: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(t.Number()),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  msearchTemplateBody: t.Array(GlobalMsearchTemplateRequestItemSchema),
  msearchTemplate1Query: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(t.Number()),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  msearchTemplate1Body: t.Array(GlobalMsearchTemplateRequestItemSchema),
  msearchTemplate2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  msearchTemplate2Query: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(t.Number()),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  msearchTemplate2Body: t.Array(GlobalMsearchTemplateRequestItemSchema),
  msearchTemplate3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  msearchTemplate3Query: t.Object({
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    max_concurrent_searches: t.Optional(t.Number()),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
    rest_total_hits_as_int: t.Optional(t.Boolean({ default: false })),
    typed_keys: t.Optional(t.Boolean({ default: false })),
  }),
  msearchTemplate3Body: t.Array(GlobalMsearchTemplateRequestItemSchema),
} as const

export type MsearchModel = {
  [k in keyof typeof MsearchModel]: UnwrapSchema<(typeof MsearchModel)[k]>
}
