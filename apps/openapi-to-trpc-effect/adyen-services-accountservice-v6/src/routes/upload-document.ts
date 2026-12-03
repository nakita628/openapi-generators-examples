import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAccountHolderResponseSchema, UploadDocumentRequestSchema } from '../components'

const t = initTRPC.create()

export const uploadDocumentRouter = t.router({
  postUploadDocument: t.procedure
    .input(Schema.toStandardSchemaV1(UploadDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
