import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  QuotationListItemSchema,
  QuotationRequestBaseSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const QuotationsModel = {
  get_quotationsQuery: t.Object({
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
    start_quotation_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_quotation_date: t.Optional(t.Date({ example: '2025-05-01' })),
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
    quotation_no: t.Optional(t.String({ example: 'Q-2024-0001' })),
    start_gross_profit_amount_excluding_tax: t.Optional(
      t.Number({ format: 'double', minimum: -999999999999, maximum: 999999999999, example: 10000 }),
    ),
    end_gross_profit_amount_excluding_tax: t.Optional(
      t.Number({
        format: 'double',
        minimum: -999999999999,
        maximum: 999999999999,
        example: 500000,
      }),
    ),
    start_gross_profit_rate: t.Optional(
      t.Number({ format: 'double', minimum: -99999.999, maximum: 99999.999, example: 10 }),
    ),
    end_gross_profit_rate: t.Optional(
      t.Number({ format: 'double', minimum: -99999.999, maximum: 99999.999, example: 50 }),
    ),
    quotation_status: t.Optional(
      t.UnionEnum(['unanswered', 'order_received', 'order_lost'], {
        example: 'unanswered',
        default: undefined,
      }),
    ),
    billing_status: t.Optional(
      t.UnionEnum(['not_billed', 'partially_billed', 'billed', 'none'], {
        example: 'not_billed',
        default: undefined,
      }),
    ),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_quotationsResponse200: t.Object(
    { quotations: t.Array(QuotationListItemSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_quotationBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object({}, { additionalProperties: false }),
    QuotationRequestBaseSchema,
  ]),
  get_quotationParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_quotationQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_quotationParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_quotationBody: t.Intersect([
    WithCompanyIdSchema,
    QuotationRequestBaseSchema,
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
  update_quotation_statusParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  cancel_quotationParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type QuotationsModel = {
  [k in keyof typeof QuotationsModel]: UnwrapSchema<(typeof QuotationsModel)[k]>
}
