import { t, type UnwrapSchema } from 'elysia'
import {
  BusinessDigestSchema,
  BusinessRequestBaseSchema,
  PaginationMetaSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const BusinessesModel = {
  get_businessesQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    start_business_date: t.Optional(t.Date()),
    end_business_date: t.Optional(t.Date()),
    start_last_updated_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2025-05-01' })),
    'sales_progression_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01K35WX4YTCRD5KG58GGWEV8JT' })),
    ),
    'business_phase_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01K35WX4YTCRD5KG58GGWEV8JT' })),
    ),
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
    code: t.Optional(t.String({ example: 'B-0000000003' })),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_businessesResponse200: t.Object(
    { businesses: t.Array(BusinessDigestSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_businessBody: t.Intersect([
    WithCompanyIdSchema,
    BusinessRequestBaseSchema,
    t.Object({}, { additionalProperties: false }),
  ]),
  get_businessParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_businessQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_businessParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_businessBody: t.Intersect([WithCompanyIdSchema, BusinessRequestBaseSchema]),
  cancel_businessParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  close_businessParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  reopen_businessParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type BusinessesModel = {
  [k in keyof typeof BusinessesModel]: UnwrapSchema<(typeof BusinessesModel)[k]>
}
