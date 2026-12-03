import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalMsearchMultiSearchResultSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
  TypesExpandWildcardsSchema,
  TypesIndicesSchema,
  TypesRoutingSchema,
  TypesSearchTypeSchema,
} from '../components'

const t = initTRPC.create()

export const msearchRouter = t.router({
  getMsearch: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'index?': TypesIndicesSchema,
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'rest_total_hits_as_int?': 'boolean',
        'routing?': TypesRoutingSchema,
        'search_type?': TypesSearchTypeSchema,
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearch: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_named_queries_score?': 'boolean',
        'index?': TypesIndicesSchema,
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'rest_total_hits_as_int?': 'boolean',
        'routing?': TypesRoutingSchema,
        'search_type?': TypesSearchTypeSchema,
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMsearchTemplate: t.procedure
    .input(
      type({
        'ccs_minimize_roundtrips?': 'boolean',
        'max_concurrent_searches?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchTemplateRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearchTemplate: t.procedure
    .input(
      type({
        'ccs_minimize_roundtrips?': 'boolean',
        'max_concurrent_searches?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        body: type(GlobalMsearchTemplateRequestItemSchema).array(),
      }),
    )
    .output(GlobalMsearchMultiSearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
