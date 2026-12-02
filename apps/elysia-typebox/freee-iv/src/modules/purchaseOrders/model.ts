import { t, type UnwrapSchema } from 'elysia'

export const PurchaseOrdersModel = {
  purchaseOrdersIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    purchase_order_number: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    subject: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    partner_ids: t.Optional(t.String({ maxLength: 255 })),
    deal_status: t.Optional(t.UnionEnum(['registered', 'unregistered'], { default: undefined })),
    sending_status: t.Optional(t.UnionEnum(['sent', 'unsent'], { default: undefined })),
    cancel_status: t.Optional(t.UnionEnum(['canceled', 'uncanceled'], { default: undefined })),
    payment_status: t.Optional(t.UnionEnum(['settled', 'unsettled'], { default: undefined })),
    start_purchase_order_date: t.Optional(t.Date()),
    end_purchase_order_date: t.Optional(t.Date()),
    start_collects_on: t.Optional(t.Date()),
    end_collects_on: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  }),
  purchaseOrdersTemplatesIndexQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  purchaseOrdersShowParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  purchaseOrdersShowQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  purchaseOrdersUpdateParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  purchaseOrdersCancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  purchaseOrdersCancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
  purchaseOrdersUncancelParams: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
  purchaseOrdersUncancelBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '事業所ID',
    }),
  }),
} as const

export type PurchaseOrdersModel = {
  [k in keyof typeof PurchaseOrdersModel]: UnwrapSchema<(typeof PurchaseOrdersModel)[k]>
}
