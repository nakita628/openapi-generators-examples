import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FleetTypesCheckpointSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchResponseItemSchema,
  TypesExpandWildcardsSchema,
  TypesSearchTypeSchema,
} from '../components'

const t = initTRPC.create()

export const fleetRouter = t.router({
  getFleetFleetMsearch: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'wait_for_checkpoints?': type(FleetTypesCheckpointSchema).array(),
        'allow_partial_search_results?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(type({ docs: type(GlobalMsearchResponseItemSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFleetFleetMsearch: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'ccs_minimize_roundtrips?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'max_concurrent_searches?': 'number',
        'max_concurrent_shard_requests?': 'number',
        'pre_filter_shard_size?': 'number',
        'search_type?': TypesSearchTypeSchema,
        'rest_total_hits_as_int?': 'boolean',
        'typed_keys?': 'boolean',
        'wait_for_checkpoints?': type(FleetTypesCheckpointSchema).array(),
        'allow_partial_search_results?': 'boolean',
        body: type(GlobalMsearchRequestItemSchema).array(),
      }),
    )
    .output(type({ docs: type(GlobalMsearchResponseItemSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
