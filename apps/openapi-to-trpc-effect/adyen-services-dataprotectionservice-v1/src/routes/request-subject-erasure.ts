import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SubjectErasureByPspReferenceRequestSchema,
  SubjectErasureResponseSchema,
} from '../components'

const t = initTRPC.create()

export const requestSubjectErasureRouter = t.router({
  postRequestSubjectErasure: t.procedure
    .input(Schema.toStandardSchemaV1(SubjectErasureByPspReferenceRequestSchema))
    .output(Schema.toStandardSchemaV1(SubjectErasureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
