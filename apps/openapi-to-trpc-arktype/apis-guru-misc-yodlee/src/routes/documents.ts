import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentDownloadResponseSchema, DocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      type({
        'Keyword?': 'string',
        'accountId?': 'string',
        'docType?': 'string',
        'fromDate?': 'string',
        'toDate?': 'string',
      }),
    )
    .output(DocumentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(type({ documentId: 'string' }))
    .output(DocumentDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure.input(type({ documentId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
