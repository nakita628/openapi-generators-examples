import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EpochBlockContentSchema,
  EpochContentArraySchema,
  EpochContentSchema,
  EpochParamContentSchema,
  EpochStakeContentSchema,
  EpochStakePoolContentSchema,
} from '../components'

const t = initTRPC.create()

export const epochsRouter = t.router({
  getEpochsLatest: t.procedure.output(EpochContentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEpochsLatestParameters: t.procedure.output(EpochParamContentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEpochsNumber: t.procedure
    .input(type({ number: 'number.integer' }))
    .output(EpochContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberNext: t.procedure
    .input(
      type({
        number: 'number.integer',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
      }),
    )
    .output(EpochContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberPrevious: t.procedure
    .input(
      type({
        number: 'number.integer',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
      }),
    )
    .output(EpochContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakes: t.procedure
    .input(
      type({
        number: 'number.integer',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
      }),
    )
    .output(EpochStakeContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakesPoolId: t.procedure
    .input(
      type({
        number: 'number.integer',
        pool_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
      }),
    )
    .output(EpochStakePoolContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocks: t.procedure
    .input(
      type({
        number: 'number.integer',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(EpochBlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocksPoolId: t.procedure
    .input(
      type({
        number: 'number.integer',
        pool_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(EpochBlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberParameters: t.procedure
    .input(type({ number: 'number.integer' }))
    .output(EpochParamContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
