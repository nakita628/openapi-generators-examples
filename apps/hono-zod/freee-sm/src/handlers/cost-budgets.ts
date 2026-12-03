import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  WithCompanyIdSchema,
  CostBudgetRequestBaseSchema,
  ProcurementCostBudgetRequestPropertiesSchema,
  BasicCostBudgetRequestPropertiesSchema,
  CostBudgetCreateRequestDetailSchema,
} from '../components'

export const costBudgetsHandler = new Hono()
  .get(
    '/cost_budgets',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
        type: z
          .enum(['procurement', 'external_procurement', 'other_cost'])
          .meta({ examples: ['procurement'] })
          .exactOptional(),
        start_amount_excluding_tax: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        end_amount_excluding_tax: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [1000] })
          .exactOptional(),
        start_date_period: z.iso
          .date()
          .meta({ examples: ['2025-04-01'] })
          .exactOptional(),
        end_date_period: z.iso
          .date()
          .meta({ examples: ['2025-06-30'] })
          .exactOptional(),
        'master_item_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        start_quantity: z.coerce
          .bigint()
          .pipe(z.int64().min(-99999999n).max(99999999n))
          .meta({ examples: [1] })
          .exactOptional(),
        end_quantity: z.coerce
          .bigint()
          .pipe(z.int64().min(-99999999n).max(99999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        start_unit_price: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [100] })
          .exactOptional(),
        end_unit_price: z.coerce
          .bigint()
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({ examples: [10000] })
          .exactOptional(),
        'charge_employee_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [1001] }),
            ),
          )
          .exactOptional(),
        'charge_member_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        'reporting_section_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [67890] }),
            ),
          )
          .exactOptional(),
        'supplier_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [1001] }),
            ),
          )
          .exactOptional(),
        'payment_partner_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [1002] }),
            ),
          )
          .exactOptional(),
        'accounting_reporting_section_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [67890] }),
            ),
          )
          .exactOptional(),
        'item_tag_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [2001] }),
            ),
          )
          .exactOptional(),
        'segment_tag_1_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [12345] }),
            ),
          )
          .exactOptional(),
        'segment_tag_2_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [12345] }),
            ),
          )
          .exactOptional(),
        'segment_tag_3_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(9223372036854775808n))
                .meta({ examples: [12345] }),
            ),
          )
          .exactOptional(),
        'business_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .length(26)
                .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          )
          .exactOptional(),
        cost_budget_no: z
          .string()
          .meta({ examples: ['CB-2024-0001'] })
          .exactOptional(),
        start_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-01-01'] })
          .exactOptional(),
        end_last_updated_date: z.iso
          .date()
          .meta({ examples: ['2025-05-01'] })
          .exactOptional(),
        canceled: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cost_budgets',
    sValidator('json', z.intersection(WithCompanyIdSchema, CostBudgetCreateRequestDetailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cost_budgets/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cost_budgets/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(WithCompanyIdSchema, CostBudgetRequestBaseSchema),
          BasicCostBudgetRequestPropertiesSchema,
        ),
        ProcurementCostBudgetRequestPropertiesSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cost_budgets/:id/cancellation',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .length(26)
          .meta({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
      }),
    ),
    sValidator('json', WithCompanyIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
