import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAccountHolderResponseSchema, UploadDocumentRequestSchema } from '../components'

const t = initTRPC.create()

export const uploadDocumentRouter = t.router({
  postUploadDocument: t.procedure
    .input(UploadDocumentRequestSchema)
    .output(UpdateAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
