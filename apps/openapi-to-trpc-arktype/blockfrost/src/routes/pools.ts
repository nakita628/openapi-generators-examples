import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyObjectSchema,
  PoolBlocksSchema,
  PoolDelegatorsSchema,
  PoolHistorySchema,
  PoolListExtendedSchema,
  PoolListRetireSchema,
  PoolListSchema,
  PoolMetadataSchema,
  PoolRelaysSchema,
  PoolSchema,
  PoolUpdatesSchema,
  PoolVotesSchema,
} from '../components'

const t = initTRPC.create()

export const poolsRouter = t.router({
  getPools: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsExtended: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolListExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsRetired: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolListRetireSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsRetiring: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolListRetireSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolId: t.procedure
    .input(type({ pool_id: 'string' }))
    .output(PoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdHistory: t.procedure
    .input(
      type({
        pool_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdMetadata: t.procedure
    .input(type({ pool_id: 'string' }))
    .output(type(PoolMetadataSchema).or(EmptyObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdRelays: t.procedure
    .input(type({ pool_id: 'string' }))
    .output(PoolRelaysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdDelegators: t.procedure
    .input(
      type({
        pool_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolDelegatorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdBlocks: t.procedure
    .input(
      type({
        pool_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolBlocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdUpdates: t.procedure
    .input(
      type({
        pool_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdVotes: t.procedure
    .input(
      type({
        pool_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(PoolVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
