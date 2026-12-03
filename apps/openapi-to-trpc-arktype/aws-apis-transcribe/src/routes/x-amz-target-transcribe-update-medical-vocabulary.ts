import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMedicalVocabularyRequestSchema,
  UpdateMedicalVocabularyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeUpdateMedicalVocabulary: t.procedure
    .input(UpdateMedicalVocabularyRequestSchema)
    .output(UpdateMedicalVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
