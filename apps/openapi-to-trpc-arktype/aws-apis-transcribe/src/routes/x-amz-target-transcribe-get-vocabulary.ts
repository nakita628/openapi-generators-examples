import { initTRPC, TRPCError } from '@trpc/server'
import { GetVocabularyRequestSchema, GetVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetVocabularyRouter = t.router({
  postXAmzTargetTranscribeGetVocabulary: t.procedure
    .input(GetVocabularyRequestSchema)
    .output(GetVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
