import { t, type UnwrapSchema } from 'elysia'
import {
  AmountSetSchema,
  AmountSetRateSchema,
  BillingCreatingMethodTypeWithNoneSchema,
  CollectionMethodTypeWithNoneSchema,
  PaginationMetaSchema,
  PeriodicSaleDigestSchema,
  PeriodicSaleLineDetailSchema,
  PeriodicSaleRequestBaseSchema,
  RecurrenceRuleSchema,
  SalesEntrySchema,
  ScheduledDateRuleSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const PeriodicSalesModel = {
  list_periodic_salesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    canceled: t.Optional(t.Boolean({ default: false })),
    start_recurrence_period: t.Optional(t.Date({ example: '2024-01-01' })),
    end_recurrence_period: t.Optional(t.Date({ example: '2024-12-31' })),
    start_recorded_count: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 0 }),
    ),
    end_recorded_count: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 12 }),
    ),
    start_total_schedule_count: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 0 }),
    ),
    end_total_schedule_count: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, example: 12 }),
    ),
    start_next_sales_on: t.Optional(t.Date({ example: '2024-01-01' })),
    end_next_sales_on: t.Optional(t.Date({ example: '2024-12-31' })),
    start_last_revenue_recognition_date: t.Optional(t.Date({ example: '2024-01-01' })),
    end_last_revenue_recognition_date: t.Optional(t.Date({ example: '2024-12-31' })),
    'customer_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
      ),
    ),
    'charge_employee_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
      ),
    ),
    'charge_member_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    'reporting_section_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 67890 }),
      ),
    ),
    'business_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    periodic_sales_no: t.Optional(t.String({ example: 'PS-2024-0001' })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  list_periodic_salesResponse200: t.Object(
    { periodic_sales: t.Array(PeriodicSaleDigestSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_periodic_saleBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object({}, { additionalProperties: false }),
    PeriodicSaleRequestBaseSchema,
  ]),
  get_periodic_saleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_periodic_saleQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  get_periodic_saleResponse200: t.Intersect([
    PeriodicSaleDigestSchema,
    t.Object({
      total_amount_set: AmountSetSchema,
      each_amount_set: AmountSetSchema,
      each_amount_set_rates: t.Array(AmountSetRateSchema, { description: '定期売上単体の税率' }),
      customer_order_no: t.Union([
        t.String({ example: 'PO-2025-001', description: '顧客注文No.' }),
        t.Null(),
      ]),
      recurrence_rule: RecurrenceRuleSchema,
      next_sales_on: t.Union([
        t.Date({ example: '2025-05-31', description: '次回売上予定日' }),
        t.Null(),
      ]),
      lines: t.Array(PeriodicSaleLineDetailSchema, { description: '定期売上明細リスト' }),
      billing_creating_method_type: BillingCreatingMethodTypeWithNoneSchema,
      bills_on_rule: t.Union([ScheduledDateRuleSchema, t.Null()]),
      invoice_template_name: t.Optional(
        t.Union([
          t.String({ example: 'デフォルトテンプレート', description: '請求書テンプレート名称' }),
          t.Null(),
        ]),
      ),
      invoice_subject: t.Optional(
        t.Union([t.String({ example: '月額保守費用', description: '請求書件名' }), t.Null()]),
      ),
      collects_on_rule: t.Union([ScheduledDateRuleSchema, t.Null()]),
      collection_method_type: CollectionMethodTypeWithNoneSchema,
    }),
  ]),
  update_periodic_saleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_periodic_saleBody: t.Intersect([
    WithCompanyIdSchema,
    PeriodicSaleRequestBaseSchema,
    t.Object(
      {
        invoice_template_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9223372036854776000,
            example: 10002,
            description: '請求書テンプレートID',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  list_periodic_sale_sales_entriesParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  list_periodic_sale_sales_entriesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  list_periodic_sale_sales_entriesResponse200: t.Object(
    { sales_entries: t.Array(SalesEntrySchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  cancel_periodic_saleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type PeriodicSalesModel = {
  [k in keyof typeof PeriodicSalesModel]: UnwrapSchema<(typeof PeriodicSalesModel)[k]>
}
