import { t, type UnwrapSchema } from 'elysia'
import {
  PaginationMetaSchema,
  ProcurementDigestSchema,
  ProcurementRequestBaseSchema,
  ProcurementUpdateRequestBodySchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const ProcurementsModel = {
  get_procurementsQuery: t.Object({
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
    start_procurement_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_procurement_date: t.Optional(t.Date({ example: '2025-05-01' })),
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
    procurement_no: t.Optional(t.String({ example: 'PR-2024-0001' })),
    payment_status: t.Optional(
      t.UnionEnum(['not_settled', 'partially_settled', 'settled', 'none'], {
        example: 'not_settled',
        default: undefined,
      }),
    ),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_procurementsResponse200: t.Object(
    { procurements: t.Array(ProcurementDigestSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_procurementBody: t.Intersect([
    WithCompanyIdSchema,
    t.Object({}, { additionalProperties: false }),
    ProcurementRequestBaseSchema,
  ]),
  get_procurementParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_procurementQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_procurementParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_procurementBody: t.Intersect([WithCompanyIdSchema, ProcurementUpdateRequestBodySchema]),
  cancel_procurementParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_procurement_payment_statusParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type ProcurementsModel = {
  [k in keyof typeof ProcurementsModel]: UnwrapSchema<(typeof ProcurementsModel)[k]>
}
