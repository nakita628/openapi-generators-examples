import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SummarizedTaskViewSchema, SwapIndexesPayloadSchema } from '../components'

const t = initTRPC.create()

export const swapIndexesRouter = t.router({
  postSwapIndexes: t.procedure
    .input(type(SwapIndexesPayloadSchema).array())
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
