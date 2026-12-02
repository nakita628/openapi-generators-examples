import { t, type UnwrapSchema } from 'elysia'

export const QuotationsModel = {
  quotationsIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    quotation_number: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    subject: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    partner_ids: t.Optional(t.String({ maxLength: 255 })),
    sending_status: t.Optional(t.UnionEnum(['sent', 'unsent'], { default: undefined })),
    cancel_status: t.Optional(t.UnionEnum(['canceled', 'uncanceled'], { default: undefined })),
    start_quotation_date: t.Optional(t.Date()),
    end_quotation_date: t.Optional(t.Date()),
    start_expiration_date: t.Optional(t.Date()),
    end_expiration_date: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    sales_management_origin: t.Optional(t.Boolean({ default: false })),
  }),
  quotationsTemplatesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  quotationsShowParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  quotationsShowQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  quotationsUpdateParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  quotationsCancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  quotationsCancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
  quotationsUncancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  quotationsUncancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
} as const

export type QuotationsModel = {
  [k in keyof typeof QuotationsModel]: UnwrapSchema<(typeof QuotationsModel)[k]>
}
