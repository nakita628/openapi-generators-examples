import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNodeShardSchema,
  TypesRoutingSchema,
} from '../components'

const t = initTRPC.create()

export const searchShardsRouter = t.router({
  getSearchShards: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
      }),
    )
    .output(
      type({
        nodes: type({ '[string]': GlobalSearchShardsSearchShardsNodeAttributesSchema }),
        shards: type(type(TypesNodeShardSchema).array()).array(),
        indices: type({ '[string]': GlobalSearchShardsShardStoreIndexSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchShards: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'preference?': 'string',
        'routing?': TypesRoutingSchema,
      }),
    )
    .output(
      type({
        nodes: type({ '[string]': GlobalSearchShardsSearchShardsNodeAttributesSchema }),
        shards: type(type(TypesNodeShardSchema).array()).array(),
        indices: type({ '[string]': GlobalSearchShardsShardStoreIndexSchema }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
