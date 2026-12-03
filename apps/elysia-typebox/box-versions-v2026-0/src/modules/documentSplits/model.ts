import { t, type UnwrapSchema } from 'elysia'

export const DocumentSplitsModel = {
  getDocumentSplitsV20260Query: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getDocumentSplitsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postDocumentSplitsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  getDocumentSplitsIdV20260Params: t.Object({ document_split_id: t.String() }),
  getDocumentSplitsIdV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type DocumentSplitsModel = {
  [k in keyof typeof DocumentSplitsModel]: UnwrapSchema<(typeof DocumentSplitsModel)[k]>
}
