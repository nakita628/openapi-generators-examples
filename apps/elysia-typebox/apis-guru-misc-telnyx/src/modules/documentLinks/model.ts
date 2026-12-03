import { t, type UnwrapSchema } from 'elysia'
import { DocServiceDocumentLinkSchema, PaginationMetaSchema } from '../../components/schemas'

export const DocumentLinksModel = {
  listDocumentLinksQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[document_id]': t.Optional(
      t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
    ),
    'filter[linked_record_type]': t.Optional(t.String({ example: 'porting_order' })),
    'filter[linked_resource_id]': t.Optional(
      t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
    ),
  }),
  listDocumentLinksResponse200: t.Object({
    data: t.Optional(t.Array(DocServiceDocumentLinkSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
} as const

export type DocumentLinksModel = {
  [k in keyof typeof DocumentLinksModel]: UnwrapSchema<(typeof DocumentLinksModel)[k]>
}
