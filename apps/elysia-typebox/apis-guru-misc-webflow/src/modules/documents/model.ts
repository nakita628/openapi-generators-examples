import { t, type UnwrapSchema } from 'elysia'

export const DocumentsModel = {
  getDocumentsQuery: t.Object({
    datasetId: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    order: t.Optional(t.String()),
    documentId: t.Optional(t.String()),
    consentId: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
    sortBy: t.Optional(t.String()),
  }),
  postDocumentsHeaders: t.Object({ 'content-type': t.String() }),
  deleteDocumentsQuery: t.Object({
    consentId: t.Optional(t.String()),
    datasetId: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  getDocumentsByDocumentIdParams: t.Object({ documentId: t.String() }),
  deleteDocumentsByDocumentIdParams: t.Object({ documentId: t.String() }),
  optionsDocumentsByDocumentIdParams: t.Object({ documentId: t.String() }),
  patchDocumentsByDocumentIdParams: t.Object({ documentId: t.String() }),
  patchDocumentsByDocumentIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
