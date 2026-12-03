import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SearchableSnapshotsCacheStatsNodeSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  TypesExpandWildcardsSchema,
  TypesNodeIdsSchema,
} from '../components'

const t = initTRPC.create()

export const searchableSnapshotsRouter = t.router({
  getSearchableSnapshotsCacheStats: t.procedure
    .output(type({ nodes: type({ '[string]': SearchableSnapshotsCacheStatsNodeSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsNodeIdCacheStats: t.procedure
    .input(type({ node_id: TypesNodeIdsSchema }))
    .output(type({ nodes: type({ '[string]': SearchableSnapshotsCacheStatsNodeSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchableSnapshotsCacheClear: t.procedure
    .input(
      type({
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'allow_no_indices?': 'boolean',
        'ignore_unavailable?': 'boolean',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchableSnapshotsStats: t.procedure
    .input(type({ 'level?': SearchableSnapshotsTypesStatsLevelSchema }))
    .output(type({ stats: type({}), total: type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
