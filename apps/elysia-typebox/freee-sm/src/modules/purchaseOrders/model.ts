import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  PurchaseOrderDigestSchema,
  PurchaseOrderRequestBaseSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const PurchaseOrdersModel = {
  get_purchase_ordersQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    start_registered_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_registered_date: t.Optional(t.Date({ example: '2025-05-01' })),
    start_last_updated_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2025-05-01' })),
    start_purchase_order_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_purchase_order_date: t.Optional(t.Date({ example: '2025-05-01' })),
    'charge_employee_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
      ),
    ),
    'charge_member_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    'supplier_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
      ),
    ),
    'business_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    purchase_order_no: t.Optional(t.String({ example: 'PO-2024-0001' })),
    payment_status: t.Optional(
      t.UnionEnum(['none', 'not_settled', 'partially_settled', 'settled'], {
        example: 'not_settled',
        default: undefined,
      }),
    ),
    issued: t.Optional(t.Boolean()),
    procurement_status: t.Optional(
      t.UnionEnum(['not_sold', 'partially_sold', 'sold'], {
        example: 'not_sold',
        default: undefined,
      }),
    ),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_purchase_ordersResponse200: t.Object(
    { purchase_orders: t.Array(PurchaseOrderDigestSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_purchase_orderBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object({}, { additionalProperties: false }),
    PurchaseOrderRequestBaseSchema,
  ]),
  get_purchase_orderParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_purchase_orderQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_purchase_orderParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_purchase_orderBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object(
      {
        branch_no: t.Optional(
          t.Union([
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1,
              description: '枝番',
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
    PurchaseOrderRequestBaseSchema,
  ]),
  cancel_purchase_orderParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type PurchaseOrdersModel = {
  [k in keyof typeof PurchaseOrdersModel]: UnwrapSchema<(typeof PurchaseOrdersModel)[k]>
}
