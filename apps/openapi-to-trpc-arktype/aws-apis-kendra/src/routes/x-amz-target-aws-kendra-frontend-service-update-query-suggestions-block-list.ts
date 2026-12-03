import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateQuerySuggestionsBlockListRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockList: t.procedure
    .input(UpdateQuerySuggestionsBlockListRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
