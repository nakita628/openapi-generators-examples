import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OutliersRequestSchema, TimeSeriesOutliersResponseSchema } from '../components'

const t = initTRPC.create()

export const outlierRouter = t.router({
  postOutlier: t.procedure
    .input(OutliersRequestSchema)
    .output(type(TimeSeriesOutliersResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
