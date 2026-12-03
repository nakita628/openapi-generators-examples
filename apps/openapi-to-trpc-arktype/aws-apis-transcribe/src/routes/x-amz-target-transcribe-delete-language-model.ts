import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLanguageModelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteLanguageModelRouter = t.router({
  postXAmzTargetTranscribeDeleteLanguageModel: t.procedure
    .input(DeleteLanguageModelRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
