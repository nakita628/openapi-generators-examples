import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetUploadedDocumentsRequestSchema,
  GetUploadedDocumentsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getUploadedDocumentsRouter = t.router({
  postGetUploadedDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(GetUploadedDocumentsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUploadedDocumentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
