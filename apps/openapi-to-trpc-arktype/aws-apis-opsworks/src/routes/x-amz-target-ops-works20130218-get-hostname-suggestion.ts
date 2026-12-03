import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetHostnameSuggestionRequestSchema,
  GetHostnameSuggestionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218GetHostnameSuggestionRouter = t.router({
  postXAmzTargetOpsWorks20130218GetHostnameSuggestion: t.procedure
    .input(GetHostnameSuggestionRequestSchema)
    .output(GetHostnameSuggestionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
