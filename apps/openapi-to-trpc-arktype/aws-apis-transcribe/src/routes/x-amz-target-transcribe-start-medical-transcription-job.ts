import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartMedicalTranscriptionJobRequestSchema,
  StartMedicalTranscriptionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeStartMedicalTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeStartMedicalTranscriptionJob: t.procedure
    .input(StartMedicalTranscriptionJobRequestSchema)
    .output(StartMedicalTranscriptionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
