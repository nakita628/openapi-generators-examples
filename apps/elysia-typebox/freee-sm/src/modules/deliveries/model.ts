import { t, type UnwrapSchema } from 'elysia'
import {
  DeliveryDigestSchema,
  DeliveryRequestBaseSchema,
  PaginationMetaSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const DeliveriesModel = {
  get_deliveriesQuery: t.Object({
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
    start_delivery_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_delivery_date: t.Optional(t.Date({ example: '2025-05-01' })),
    start_acceptance_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_acceptance_date: t.Optional(t.Date({ example: '2025-05-01' })),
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
    delivery_no: t.Optional(t.String({ example: 'D-2024-0001' })),
    delivery_status: t.Optional(
      t.UnionEnum(['not_delivered', 'delivered'], { example: 'not_delivered', default: undefined }),
    ),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_deliveriesResponse200: t.Object(
    { deliveries: t.Array(DeliveryDigestSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_deliveryBody: t.Intersect([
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
      },
      { additionalProperties: false },
    ),
    DeliveryRequestBaseSchema,
  ]),
  get_deliveryParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_deliveryQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_deliveryParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_deliveryBody: t.Intersect([
    WithCompanyIdSchema,
    DeliveryRequestBaseSchema,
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
  ]),
  cancel_deliveryParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_delivery_statusParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_acceptance_statusParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type DeliveriesModel = {
  [k in keyof typeof DeliveriesModel]: UnwrapSchema<(typeof DeliveriesModel)[k]>
}
