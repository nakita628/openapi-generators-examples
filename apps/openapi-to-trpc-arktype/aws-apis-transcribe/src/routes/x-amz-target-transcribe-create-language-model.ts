import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLanguageModelRequestSchema, CreateLanguageModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateLanguageModelRouter = t.router({
  postXAmzTargetTranscribeCreateLanguageModel: t.procedure
    .input(CreateLanguageModelRequestSchema)
    .output(CreateLanguageModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
