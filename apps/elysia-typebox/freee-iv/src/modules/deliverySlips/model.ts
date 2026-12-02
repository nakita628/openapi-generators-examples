import { t, type UnwrapSchema } from 'elysia'

export const DeliverySlipsModel = {
  deliverySlipsIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    delivery_slip_number: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    subject: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    partner_ids: t.Optional(t.String({ maxLength: 255 })),
    payment_status: t.Optional(t.UnionEnum(['settled', 'unsettled'], { default: undefined })),
    deal_status: t.Optional(t.UnionEnum(['registered', 'unregistered'], { default: undefined })),
    sending_status: t.Optional(t.UnionEnum(['sent', 'unsent'], { default: undefined })),
    cancel_status: t.Optional(t.UnionEnum(['canceled', 'uncanceled'], { default: undefined })),
    start_delivery_slip_date: t.Optional(t.Date()),
    end_delivery_slip_date: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    sales_management_origin: t.Optional(t.Boolean({ default: false })),
  }),
  deliverySlipsTemplatesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  deliverySlipsShowParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  deliverySlipsShowQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  deliverySlipsUpdateParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  deliverySlipsCancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  deliverySlipsCancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
  deliverySlipsUncancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  deliverySlipsUncancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
} as const

export type DeliverySlipsModel = {
  [k in keyof typeof DeliverySlipsModel]: UnwrapSchema<(typeof DeliverySlipsModel)[k]>
}
