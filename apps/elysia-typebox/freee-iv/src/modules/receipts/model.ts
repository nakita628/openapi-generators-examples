import { t, type UnwrapSchema } from 'elysia'

export const ReceiptsModel = {
  receiptsIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    receipt_number: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    subject: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    partner_ids: t.Optional(t.String({ maxLength: 255 })),
    deal_status: t.Optional(t.UnionEnum(['registered', 'unregistered'], { default: undefined })),
    sending_status: t.Optional(t.UnionEnum(['sent', 'unsent'], { default: undefined })),
    payment_status: t.Optional(t.UnionEnum(['settled', 'unsettled'], { default: undefined })),
    cancel_status: t.Optional(t.UnionEnum(['canceled', 'uncanceled'], { default: undefined })),
    start_receipt_date: t.Optional(t.Date()),
    end_receipt_date: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  receiptsTemplatesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  receiptsShowParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  receiptsShowQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  receiptsUpdateParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  receiptsCancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  receiptsCancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
  receiptsUncancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  receiptsUncancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
} as const

export type ReceiptsModel = {
  [k in keyof typeof ReceiptsModel]: UnwrapSchema<(typeof ReceiptsModel)[k]>
}
