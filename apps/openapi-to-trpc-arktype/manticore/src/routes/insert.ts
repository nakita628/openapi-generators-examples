import { initTRPC, TRPCError } from '@trpc/server'
import { InsertDocumentRequestSchema, SuccessResponseSchema } from '../components'

const t = initTRPC.create()

export const insertRouter = t.router({
  postInsert: t.procedure
    .input(InsertDocumentRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
