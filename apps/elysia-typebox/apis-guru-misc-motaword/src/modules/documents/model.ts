import { t, type UnwrapSchema } from 'elysia'
import { DocumentSubjectsSchema } from '../../components/schemas'

export const DocumentsModel = {
  getDocumentsQuery: t.Object({
    recent: t.Optional(t.Boolean({ default: 0 })),
    search: t.Optional(t.String()),
    type_filter: t.Optional(
      t.UnionEnum(
        [
          'ALL',
          'TEXT_DOCUMENTS',
          'PRESENTATIONS',
          'SPREADSHEETS',
          'PDFS',
          'IMAGES',
          'SUBTITLES',
          'DESIGNS',
          'LOCALIZATION',
          'WEB',
          'STYLE_GUIDES',
          'GLOSSARIES',
        ],
        { default: 'ALL' },
      ),
    ),
    language_code: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
    order_by: t.Optional(
      t.UnionEnum(['id', 'updated_at', 'created_at', 'name'], { default: 'updated_at' }),
    ),
    order_type: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    'with[]': t.Optional(t.Array(t.UnionEnum(['preview', 'editors'], { default: undefined }))),
  }),
  getAllDocumentSubjectsResponse200: t.Array(DocumentSubjectsSchema),
  getDocumentParams: t.Object({ documentId: t.String() }),
  getDocumentProgressParams: t.Object({ documentId: t.Number() }),
  regeneratePreviewParams: t.Object({
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSimilarDocumentsParams: t.Object({
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSimilarDocumentsQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    'with[]': t.Optional(t.Array(t.UnionEnum(['preview', 'editors'], { default: undefined }))),
  }),
  useAsDraftParams: t.Object({
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  useAsRegularParams: t.Object({
    documentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getUserDocumentsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getUserDocumentsQuery: t.Object({
    recent: t.Optional(t.Boolean({ default: 0 })),
    search: t.Optional(t.String()),
    type_filter: t.Optional(
      t.UnionEnum(
        [
          'ALL',
          'TEXT_DOCUMENTS',
          'PRESENTATIONS',
          'SPREADSHEETS',
          'PDFS',
          'IMAGES',
          'SUBTITLES',
          'DESIGNS',
          'LOCALIZATION',
          'WEB',
          'STYLE_GUIDES',
          'GLOSSARIES',
        ],
        { default: 'ALL' },
      ),
    ),
    language_code: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
    order_by: t.Optional(
      t.UnionEnum(['id', 'updated_at', 'created_at', 'name'], { default: 'updated_at' }),
    ),
    order_type: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
