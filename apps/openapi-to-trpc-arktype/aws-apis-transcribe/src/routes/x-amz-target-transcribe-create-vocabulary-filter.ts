import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateVocabularyFilterRequestSchema,
  CreateVocabularyFilterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeCreateVocabularyFilter: t.procedure
    .input(CreateVocabularyFilterRequestSchema)
    .output(CreateVocabularyFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
