import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLimitsInputSchema, DescribeLimitsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeLimitsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeLimits: t.procedure
    .input(DescribeLimitsInputSchema)
    .output(DescribeLimitsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
