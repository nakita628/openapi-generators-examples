import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InferenceCostSetRangeResponseSchema, InferenceCostSetResponseSchema } from '../components'

const t = initTRPC.create()

export const inferenceCostRouter = t.router({
  getInferenceCostTotal: t.procedure
    .input(
      type({
        window: 'string',
        'costBasis?': "'allocation' | 'usage'",
        'aggregate?': 'string',
        'accumulate?': "'hour' | 'day' | 'week' | 'month'",
        'filter?': 'string',
      }),
    )
    .output(InferenceCostSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceCostTimeseries: t.procedure
    .input(
      type({
        window: 'string',
        accumulate: "'hour' | 'day' | 'week' | 'month'",
        'costBasis?': "'allocation' | 'usage'",
        'aggregate?': 'string',
        'filter?': 'string',
      }),
    )
    .output(InferenceCostSetRangeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
