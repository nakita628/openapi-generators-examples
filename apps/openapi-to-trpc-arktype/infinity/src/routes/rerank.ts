import { initTRPC, TRPCError } from '@trpc/server'
import { ReRankResultSchema, RerankInputSchema } from '../components'

const t = initTRPC.create()

export const rerankRouter = t.router({
  postRerank: t.procedure
    .input(RerankInputSchema)
    .output(ReRankResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
