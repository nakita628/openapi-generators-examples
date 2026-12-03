import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateFeaturedResultsSetRequestSchema,
  CreateFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSet: t.procedure
    .input(CreateFeaturedResultsSetRequestSchema)
    .output(CreateFeaturedResultsSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
