import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMedicalTranscriptionJobRequestSchema,
  GetMedicalTranscriptionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetMedicalTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeGetMedicalTranscriptionJob: t.procedure
    .input(GetMedicalTranscriptionJobRequestSchema)
    .output(GetMedicalTranscriptionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
