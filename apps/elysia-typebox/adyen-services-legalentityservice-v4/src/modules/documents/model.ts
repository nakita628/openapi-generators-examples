import { t, type UnwrapSchema } from 'elysia'

export const DocumentsModel = {
  postDocumentsHeaders: t.Object({ 'x-requested-verification-code': t.Optional(t.String()) }),
  getDocumentsIdParams: t.Object({ id: t.String() }),
  getDocumentsIdQuery: t.Object({ skipContent: t.Optional(t.Boolean()) }),
  deleteDocumentsIdParams: t.Object({ id: t.String() }),
  patchDocumentsIdParams: t.Object({ id: t.String() }),
  patchDocumentsIdHeaders: t.Object({ 'x-requested-verification-code': t.Optional(t.String()) }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
