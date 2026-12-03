import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlockContentAddressesSchema,
  BlockContentArraySchema,
  BlockContentSchema,
  BlockContentTxsCborSchema,
  BlockContentTxsSchema,
} from '../components'

const t = initTRPC.create()

export const blocksRouter = t.router({
  getBlocksLatest: t.procedure.output(BlockContentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBlocksLatestTxs: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(BlockContentTxsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksLatestTxsCbor: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(BlockContentTxsCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumber: t.procedure
    .input(type({ hash_or_number: 'string' }))
    .output(BlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberNext: t.procedure
    .input(
      type({
        hash_or_number: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
      }),
    )
    .output(BlockContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberPrevious: t.procedure
    .input(
      type({
        hash_or_number: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
      }),
    )
    .output(BlockContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksSlotSlotNumber: t.procedure
    .input(type({ slot_number: 'number.integer' }))
    .output(BlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksEpochEpochNumberSlotSlotNumber: t.procedure
    .input(type({ epoch_number: 'number.integer', slot_number: 'number.integer' }))
    .output(BlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberTxs: t.procedure
    .input(
      type({
        hash_or_number: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(BlockContentTxsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberTxsCbor: t.procedure
    .input(
      type({
        hash_or_number: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(BlockContentTxsCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberAddresses: t.procedure
    .input(
      type({
        hash_or_number: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
      }),
    )
    .output(BlockContentAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
