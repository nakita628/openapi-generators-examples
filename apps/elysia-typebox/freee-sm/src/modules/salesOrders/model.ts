import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  SalesOrderDigestSchema,
  SalesOrderRequestBaseSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const SalesOrdersModel = {
  get_sales_ordersQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    start_last_updated_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2025-05-01' })),
    start_sales_order_date: t.Optional(t.Date({ example: '2024-01-01' })),
    end_sales_order_date: t.Optional(t.Date({ example: '2024-12-31' })),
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
    sales_order_no: t.Optional(t.String({ example: 'SO-2024-0001' })),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_sales_ordersResponse200: t.Object(
    { sales_orders: t.Array(SalesOrderDigestSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_sales_orderBody: t.Intersect([
    WithCompanyIdSchema,
    SalesOrderRequestBaseSchema,
    t.Object({}, { additionalProperties: false }),
  ]),
  get_sales_orderParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_sales_orderQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_sales_orderParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_sales_orderBody: t.Intersect([
    WithCompanyIdSchema,
    SalesOrderRequestBaseSchema,
    t.Object(
      {
        delivery_template_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9223372036854776000,
            example: 10001,
            description: '納品書テンプレートID',
          }),
        ),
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
  cancel_sales_orderParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type SalesOrdersModel = {
  [k in keyof typeof SalesOrdersModel]: UnwrapSchema<(typeof SalesOrdersModel)[k]>
}
