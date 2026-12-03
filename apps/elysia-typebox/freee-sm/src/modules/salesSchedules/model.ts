import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  SalesScheduleDigestSchema,
  SalesScheduleUpdateParamsSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const SalesSchedulesModel = {
  get_sales_schedulesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    periodic_sales_id: t.Optional(
      t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
    ),
    start_scheduled_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_scheduled_date: t.Optional(t.Date({ example: '2025-12-31' })),
    'customer_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
      ),
    ),
    start_bills_on: t.Optional(t.Date({ example: '2025-01-01' })),
    end_bills_on: t.Optional(t.Date({ example: '2025-12-31' })),
    start_collects_on: t.Optional(t.Date({ example: '2025-01-01' })),
    end_collects_on: t.Optional(t.Date({ example: '2025-12-31' })),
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
    start_last_updated_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2025-12-31' })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_sales_schedulesResponse200: t.Object(
    {
      sales_schedules: t.Array(SalesScheduleDigestSchema, { description: '売上予定一覧' }),
      meta: PaginationMetaSchema,
    },
    { additionalProperties: false },
  ),
  get_sales_scheduleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_sales_scheduleQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  delete_sales_scheduleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  delete_sales_scheduleQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_sales_scheduleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_sales_scheduleBody: t.Intersect([WithCompanyIdSchema, SalesScheduleUpdateParamsSchema]),
  actualize_sales_scheduleParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type SalesSchedulesModel = {
  [k in keyof typeof SalesSchedulesModel]: UnwrapSchema<(typeof SalesSchedulesModel)[k]>
}
