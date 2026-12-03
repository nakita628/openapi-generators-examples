import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  postAnalytics: t.procedure
    .input(AnalyticsQueryDTOSchema)
    .output(type(AnalyticsQueryResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
