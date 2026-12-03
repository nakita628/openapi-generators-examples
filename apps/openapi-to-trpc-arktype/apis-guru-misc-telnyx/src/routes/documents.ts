import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDocServiceDocumentRequestSchema,
  DocServiceDocumentSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'data?': type(DocServiceDocumentSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocuments: t.procedure
    .input(CreateDocServiceDocumentRequestSchema)
    .output(type({ 'data?': DocServiceDocumentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': DocServiceDocumentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': DocServiceDocumentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsId: t.procedure
    .input(type({ id: 'string.uuid', body: DocServiceDocumentSchema }))
    .output(type({ 'data?': DocServiceDocumentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdDownload: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
