import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DiagnosisRequestSchema, DiagnosisResponseSchema } from '../components'

const t = initTRPC.create()

export const diagnosisRouter = t.router({
  postDiagnosis: t.procedure
    .input(Schema.toStandardSchemaV1(DiagnosisRequestSchema))
    .output(Schema.toStandardSchemaV1(DiagnosisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
