import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetNamedQueryInputSchema, BatchGetNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaBatchGetNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaBatchGetNamedQuery: t.procedure
    .input(BatchGetNamedQueryInputSchema)
    .output(BatchGetNamedQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
