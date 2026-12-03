import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesResolveClusterResolveClusterInfoSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
  IndicesTypesIndexModeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNamesSchema,
} from '../components'

const t = initTRPC.create()

export const resolveRouter = t.router({
  getResolveCluster: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesResolveClusterResolveClusterInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveClusterName: t.procedure
    .input(
      type({
        name: TypesNamesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_throttled?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesResolveClusterResolveClusterInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveIndexName: t.procedure
    .input(
      type({
        name: TypesNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'allow_no_indices?': 'boolean',
        'mode?': type(IndicesTypesIndexModeSchema).or(type(IndicesTypesIndexModeSchema).array()),
        body: type({}),
      }),
    )
    .output(
      type({
        indices: type(IndicesResolveIndexResolveIndexItemSchema).array(),
        aliases: type(IndicesResolveIndexResolveIndexAliasItemSchema).array(),
        data_streams: type(IndicesResolveIndexResolveIndexDataStreamsItemSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResolveIndexName: t.procedure
    .input(
      type({
        name: TypesNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'allow_no_indices?': 'boolean',
        'mode?': type(IndicesTypesIndexModeSchema).or(type(IndicesTypesIndexModeSchema).array()),
        body: type({}),
      }),
    )
    .output(
      type({
        indices: type(IndicesResolveIndexResolveIndexItemSchema).array(),
        aliases: type(IndicesResolveIndexResolveIndexAliasItemSchema).array(),
        data_streams: type(IndicesResolveIndexResolveIndexDataStreamsItemSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
