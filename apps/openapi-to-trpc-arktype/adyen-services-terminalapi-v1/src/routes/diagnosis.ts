import { initTRPC, TRPCError } from '@trpc/server'
import { DiagnosisRequestSchema, DiagnosisResponseSchema } from '../components'

const t = initTRPC.create()

export const diagnosisRouter = t.router({
  postDiagnosis: t.procedure
    .input(DiagnosisRequestSchema)
    .output(DiagnosisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
