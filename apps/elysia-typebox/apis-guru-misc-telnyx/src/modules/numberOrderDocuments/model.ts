import { t, type UnwrapSchema } from 'elysia'
import { NumberOrderDocumentSchema, PaginationMetaSchema } from '../../components/schemas'

export const NumberOrderDocumentsModel = {
  listNumberOrderDocumentsQuery: t.Object({
    'filter[requirement_id]': t.Optional(t.String()),
    'filter[created_at][gt]': t.Optional(t.String()),
    'filter[created_at][lt]': t.Optional(t.String()),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listNumberOrderDocumentsResponse200: t.Object(
    {
      data: t.Optional(t.Array(NumberOrderDocumentSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Number Order Documents Response' },
  ),
  createNumberOrderDocumentResponse200: t.Object(
    { data: t.Optional(NumberOrderDocumentSchema) },
    { title: 'Number Order Document Response' },
  ),
  retrieveNumberOrderDocumentParams: t.Object({ number_order_document_id: t.String() }),
  retrieveNumberOrderDocumentResponse200: t.Object(
    { data: t.Optional(NumberOrderDocumentSchema) },
    { title: 'Number Order Document Response' },
  ),
  updateNumberOrderDocumentParams: t.Object({ number_order_document_id: t.String() }),
  updateNumberOrderDocumentResponse200: t.Object(
    { data: t.Optional(NumberOrderDocumentSchema) },
    { title: 'Number Order Document Response' },
  ),
} as const

export type NumberOrderDocumentsModel = {
  [k in keyof typeof NumberOrderDocumentsModel]: UnwrapSchema<(typeof NumberOrderDocumentsModel)[k]>
}
