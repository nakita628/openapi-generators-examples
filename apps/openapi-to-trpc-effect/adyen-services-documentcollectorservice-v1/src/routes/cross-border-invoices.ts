import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentUploadResponseSchema } from '../components'

const t = initTRPC.create()

export const crossBorderInvoicesRouter = t.router({
  postCrossBorderInvoices: t.procedure
    .output(Schema.toStandardSchemaV1(DocumentUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
