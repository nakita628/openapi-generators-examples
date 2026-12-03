import { t, type UnwrapSchema } from 'elysia'
import { DocServiceDocumentSchema, PaginationMetaSchema } from '../../components/schemas'

export const DocumentsModel = {
  listDocumentsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listDocumentsResponse200: t.Object({
    data: t.Optional(t.Array(DocServiceDocumentSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createDocumentResponse200: t.Object({ data: t.Optional(DocServiceDocumentSchema) }),
  retrieveDocumentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveDocumentResponse200: t.Object({ data: t.Optional(DocServiceDocumentSchema) }),
  deleteDocumentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteDocumentResponse200: t.Object({ data: t.Optional(DocServiceDocumentSchema) }),
  updateDocumentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateDocumentResponse200: t.Object({ data: t.Optional(DocServiceDocumentSchema) }),
  downloadDocServiceDocumentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
