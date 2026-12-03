import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportsHandler = new Hono().get(
  '/reports/:entity_type/',
  sValidator(
    'param',
    z.object({ entity_type: z.enum(['presidential', 'pac-party', 'house-senate', 'ie-only']) }),
  ),
  sValidator(
    'query',
    z.object({
      min_debts_owed_amount: z.string().exactOptional(),
      max_debts_owed_expenditures: z.string().exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      max_cash_on_hand_end_period_amount: z.string().exactOptional(),
      filer_type: z.enum(['e-file', 'paper']).exactOptional(),
      max_party_coordinated_expenditures: z.string().exactOptional(),
      q_spender: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      max_receipt_date: z.iso.date().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      max_independent_expenditures: z.string().exactOptional(),
      min_party_coordinated_expenditures: z.string().exactOptional(),
      committee_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      min_total_contributions: z.string().exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      min_cash_on_hand_end_period_amount: z.string().exactOptional(),
      min_receipt_date: z.iso.date().exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      min_independent_expenditures: z.string().exactOptional(),
      q_filer: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      max_disbursements_amount: z.string().exactOptional(),
      max_total_contributions: z.string().exactOptional(),
      cycle: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      amendment_indicator: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
        )
        .exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      max_receipts_amount: z.string().exactOptional(),
      is_amended: z.stringbool().exactOptional(),
      min_disbursements_amount: z.string().exactOptional(),
      min_receipts_amount: z.string().exactOptional(),
      candidate_id: z.string().exactOptional(),
      beginning_image_number: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default(['-coverage_end_date'])
        .exactOptional(),
      committee_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      report_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      most_recent: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
