import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMedicalVocabularyRequestSchema,
  CreateMedicalVocabularyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeCreateMedicalVocabulary: t.procedure
    .input(CreateMedicalVocabularyRequestSchema)
    .output(CreateMedicalVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
