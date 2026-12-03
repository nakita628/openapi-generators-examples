import { t, type UnwrapSchema } from 'elysia'

export const CreditNotesModel = {
  findAllCreditNotesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    issuing_date_from: t.Optional(t.Date({ example: '2022-07-08' })),
    issuing_date_to: t.Optional(t.Date({ example: '2022-08-09' })),
    search_term: t.Optional(t.String({ example: 'Jane' })),
    currency: t.Optional(t.String({ example: 'EUR' })),
    reason: t.Optional(
      t.UnionEnum(
        [
          'product_unsatisfactory',
          'order_change',
          'order_cancellation',
          'fraudulent_charge',
          'duplicated_charge',
          'other',
        ],
        { default: undefined },
      ),
    ),
    credit_status: t.Optional(
      t.UnionEnum(['available', 'consumed', 'voided'], { default: undefined }),
    ),
    refund_status: t.Optional(
      t.UnionEnum(['pending', 'succeeded', 'failed'], { default: undefined }),
    ),
    invoice_number: t.Optional(t.String({ example: 'INV-001-002' })),
    purchase_order_number: t.Optional(t.String({ example: 'PO-123' })),
    amount_from: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9000 })),
    amount_to: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100000 })),
    'types[]': t.Optional(
      t.Array(t.UnionEnum(['credit', 'refund', 'offset'], { default: undefined }), {
        example: ['credit', 'refund'],
      }),
    ),
    self_billed: t.Optional(t.Boolean({ example: true })),
    'billing_entity_codes[]': t.Optional(
      t.Array(t.String(), { example: ['billing_entity_code_1', 'billing_entity_code_2'] }),
    ),
  }),
  findCreditNoteParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  updateCreditNoteParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  downloadCreditNoteParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  downloadCreditNoteXmlParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  voidCreditNoteParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  replaceCreditNoteMetadataParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1f615414-ceb0-11f0-94bf-0f2d5b311aba' }),
  }),
  deleteAllCreditNoteMetadataParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  mergeCreditNoteMetadataParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  deleteCreditNoteMetadataKeyParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    key: t.String({ example: 'external_id' }),
  }),
} as const

export type CreditNotesModel = {
  [k in keyof typeof CreditNotesModel]: UnwrapSchema<(typeof CreditNotesModel)[k]>
}
