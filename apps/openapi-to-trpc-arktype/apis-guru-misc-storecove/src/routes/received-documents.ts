import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReceivedDocumentCreateSchema, ReceivedDocumentSchema } from '../components'

const t = initTRPC.create()

export const receivedDocumentsRouter = t.router({
  postReceivedDocuments: t.procedure
    .input(ReceivedDocumentCreateSchema)
    .output(ReceivedDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceivedDocumentsGuidFormat: t.procedure
    .input(type({ guid: 'string.uuid', syntax: "'json' | 'original'", format: 'string' }))
    .output(ReceivedDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
