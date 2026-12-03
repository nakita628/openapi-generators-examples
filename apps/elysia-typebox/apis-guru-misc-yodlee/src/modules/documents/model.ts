import { t, type UnwrapSchema } from 'elysia'

export const DocumentsModel = {
  getDocumentsQuery: t.Object({
    Keyword: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
    docType: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    toDate: t.Optional(t.String()),
  }),
  downloadDocumentParams: t.Object({ documentId: t.String() }),
  deleteDocumentParams: t.Object({ documentId: t.String() }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
