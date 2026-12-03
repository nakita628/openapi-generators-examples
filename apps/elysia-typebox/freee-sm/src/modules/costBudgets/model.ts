import { t, type UnwrapSchema } from 'elysia'
import {
  BasicCostBudgetRequestPropertiesSchema,
  CostBudgetCreateRequestDetailSchema,
  CostBudgetDetailSchema,
  CostBudgetRequestBaseSchema,
  PaginationMetaSchema,
  ProcurementCostBudgetRequestPropertiesSchema,
  WithCompanyIdSchema,
} from '../../components/schemas'

export const CostBudgetsModel = {
  get_cost_budgetsQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
    type: t.Optional(
      t.UnionEnum(['procurement', 'external_procurement', 'other_cost'], {
        example: 'procurement',
        default: undefined,
      }),
    ),
    start_amount_excluding_tax: t.Optional(
      t.Integer({ format: 'int64', minimum: -999999999999, maximum: 999999999999, example: 100 }),
    ),
    end_amount_excluding_tax: t.Optional(
      t.Integer({ format: 'int64', minimum: -999999999999, maximum: 999999999999, example: 1000 }),
    ),
    start_date_period: t.Optional(t.Date({ example: '2025-04-01' })),
    end_date_period: t.Optional(t.Date({ example: '2025-06-30' })),
    'master_item_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    start_quantity: t.Optional(
      t.Integer({ format: 'int64', minimum: -99999999, maximum: 99999999, example: 1 }),
    ),
    end_quantity: t.Optional(
      t.Integer({ format: 'int64', minimum: -99999999, maximum: 99999999, example: 100 }),
    ),
    start_unit_price: t.Optional(
      t.Integer({ format: 'int64', minimum: -999999999999, maximum: 999999999999, example: 100 }),
    ),
    end_unit_price: t.Optional(
      t.Integer({ format: 'int64', minimum: -999999999999, maximum: 999999999999, example: 10000 }),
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
    'supplier_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1001 }),
      ),
    ),
    'payment_partner_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 1002 }),
      ),
    ),
    'accounting_reporting_section_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 67890 }),
      ),
    ),
    'item_tag_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 2001 }),
      ),
    ),
    'segment_tag_1_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
      ),
    ),
    'segment_tag_2_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
      ),
    ),
    'segment_tag_3_ids[]': t.Optional(
      t.Array(
        t.Integer({ format: 'int64', minimum: 1, maximum: 9223372036854776000, example: 12345 }),
      ),
    ),
    'business_ids[]': t.Optional(
      t.Array(t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' })),
    ),
    cost_budget_no: t.Optional(t.String({ example: 'CB-2024-0001' })),
    start_last_updated_date: t.Optional(t.Date({ example: '2025-01-01' })),
    end_last_updated_date: t.Optional(t.Date({ example: '2025-05-01' })),
    canceled: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  get_cost_budgetsResponse200: t.Object(
    { cost_budgets: t.Array(CostBudgetDetailSchema), meta: PaginationMetaSchema },
    { additionalProperties: false },
  ),
  create_cost_budgetBody: t.Intersect([WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema]),
  get_cost_budgetParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  get_cost_budgetQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      example: 1,
    }),
  }),
  update_cost_budgetParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
  update_cost_budgetBody: t.Intersect([
    WithCompanyIdSchema,
    CostBudgetRequestBaseSchema,
    BasicCostBudgetRequestPropertiesSchema,
    ProcurementCostBudgetRequestPropertiesSchema,
  ]),
  cancel_cost_budgetParams: t.Object({
    id: t.String({ minLength: 26, maxLength: 26, example: '01JPP4FD1CVQWCDSWA90VE1ZTM' }),
  }),
} as const

export type CostBudgetsModel = {
  [k in keyof typeof CostBudgetsModel]: UnwrapSchema<(typeof CostBudgetsModel)[k]>
}
