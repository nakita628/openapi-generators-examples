import { t, type UnwrapSchema } from 'elysia'

export const InvoicesModel = {
  invoicesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    invoice_number: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    subject: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    partner_ids: t.Optional(t.String({ maxLength: 255 })),
    payment_status: t.Optional(
      t.UnionEnum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'], {
        default: undefined,
      }),
    ),
    deal_status: t.Optional(t.UnionEnum(['registered', 'unregistered'], { default: undefined })),
    sending_status: t.Optional(t.UnionEnum(['sent', 'unsent'], { default: undefined })),
    cancel_status: t.Optional(t.UnionEnum(['canceled', 'uncanceled'], { default: undefined })),
    start_billing_date: t.Optional(t.Date()),
    end_billing_date: t.Optional(t.Date()),
    start_payment_date: t.Optional(t.Date()),
    end_payment_date: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    sales_management_origin: t.Optional(t.Boolean({ default: false })),
  }),
  invoicesTemplatesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  invoicesShowParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  invoicesShowQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  invoicesUpdateParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  invoicesCancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  invoicesCancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
  invoicesUncancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  invoicesUncancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
} as const

export type InvoicesModel = {
  [k in keyof typeof InvoicesModel]: UnwrapSchema<(typeof InvoicesModel)[k]>
}
