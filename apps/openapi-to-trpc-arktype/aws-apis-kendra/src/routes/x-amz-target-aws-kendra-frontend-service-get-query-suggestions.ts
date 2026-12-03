import { initTRPC, TRPCError } from '@trpc/server'
import { GetQuerySuggestionsRequestSchema, GetQuerySuggestionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceGetQuerySuggestions: t.procedure
    .input(GetQuerySuggestionsRequestSchema)
    .output(GetQuerySuggestionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
