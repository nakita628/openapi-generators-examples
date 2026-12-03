import { t, type UnwrapSchema } from 'elysia'
import {
  BillingCreatingMethodTypeSchema,
  PaginationMetaSchema,
  SaleDigestSchema,
  SaleRequestBaseSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const SalesModel = {
  get_salesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    start_registered_date: t.Optional(t.Date({ example: '2024-01-01' })),
    end_registered_date: t.Optional(t.Date({ example: '2024-12-31' })),
    start_last_updated_date: t.Optional(t.Date({ example: '2024-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2024-12-31' })),
    start_revenue_recognition_date: t.Optional(t.Date({ example: '2024-01-01' })),
    end_revenue_recognition_date: t.Optional(t.Date({ example: '2024-12-31' })),
    'charge_employee_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
      ),
    ),
    'charge_member_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    'customer_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
      ),
    ),
    'business_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    sales_no: t.Optional(t.String({ example: 'S-2024-0001' })),
    billing_status: t.Optional(
      t.UnionEnum(['not_billed', 'billed', 'none'], { example: 'not_billed', default: undefined }),
    ),
    collection_status: t.Optional(
      t.UnionEnum(['not_settled', 'partially_settled', 'settled', 'none'], {
        example: 'not_settled',
        default: undefined,
      }),
    ),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_salesResponse200: t.Object(
    { sales: t.Array(SaleDigestSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_saleBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object(
      {
        sales_order_id: t.Optional(
          t.Union([
            t.String({
              minLength: 26,
              maxLength: 26,
              example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
              description: '受注ID',
            }),
            t.Null(),
          ]),
        ),
        delivery_id: t.Optional(
          t.Union([
            t.String({
              minLength: 26,
              maxLength: 26,
              example: '01JPP4FD1CVQWCDSWA90VE1ZTM',
              description: '納品ID',
            }),
            t.Null(),
          ]),
        ),
        billing_creating_method_type: BillingCreatingMethodTypeSchema,
      },
      { additionalProperties: false },
    ),
    SaleRequestBaseSchema,
  ]),
  get_saleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_saleQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_saleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_saleBody: t.Intersect([
    WithCompanyIdSchema,
    SaleRequestBaseSchema,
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
  cancel_saleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_sale_collection_statusParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type SalesModel = { [k in keyof typeof SalesModel]: UnwrapSchema<(typeof SalesModel)[k]> }
