import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSolutionVersionRequestSchema,
  DescribeSolutionVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeSolutionVersionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeSolutionVersion: t.procedure
    .input(DescribeSolutionVersionRequestSchema)
    .output(DescribeSolutionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
