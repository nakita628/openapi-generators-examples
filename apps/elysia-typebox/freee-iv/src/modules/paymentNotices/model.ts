import { t, type UnwrapSchema } from 'elysia'

export const PaymentNoticesModel = {
  paymentNoticesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    payment_notice_number: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    subject: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    partner_ids: t.Optional(t.String({ maxLength: 255 })),
    sending_status: t.Optional(t.UnionEnum(['sent', 'unsent'], { default: undefined })),
    cancel_status: t.Optional(t.UnionEnum(['canceled', 'uncanceled'], { default: undefined })),
    start_payment_notice_date: t.Optional(t.Date()),
    end_payment_notice_date: t.Optional(t.Date()),
    start_collects_on: t.Optional(t.Date()),
    end_collects_on: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  paymentNoticesTemplatesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  paymentNoticesShowParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  paymentNoticesShowQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  paymentNoticesUpdateParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  paymentNoticesCancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  paymentNoticesCancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
  paymentNoticesUncancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  paymentNoticesUncancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
} as const

export type PaymentNoticesModel = {
  [k in keyof typeof PaymentNoticesModel]: UnwrapSchema<(typeof PaymentNoticesModel)[k]>
}
