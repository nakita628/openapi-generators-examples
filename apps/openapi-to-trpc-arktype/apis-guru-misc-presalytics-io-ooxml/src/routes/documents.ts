import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChildObjectsSchema, DocumentSchema, DocumentTypeSchema } from '../components'

const t = initTRPC.create()

export const DocumentsRouter = t.router({
  postDocuments: t.procedure.output(type(DocumentSchema).array()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsChildObjectsId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsCloneId: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('the Source document Id'),
        'storyId?': 'string.uuid',
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentType: t.procedure.output(type(DocumentTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentTypeTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DocumentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentTypeId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(DocumentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDownloadId: t.procedure
    .input(type({ id: 'string.uuid', 'orginal?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
