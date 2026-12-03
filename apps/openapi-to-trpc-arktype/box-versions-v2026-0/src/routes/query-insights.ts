import { initTRPC, TRPCError } from '@trpc/server'
import { QueryInsightsRequestBodySchema, QueryInsightsSchema } from '../components'

const t = initTRPC.create()

export const queryInsightsRouter = t.router({
  postQueryInsights: t.procedure
    .input(QueryInsightsRequestBodySchema)
    .output(QueryInsightsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
