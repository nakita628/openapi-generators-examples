import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CommitteeTotalsPageSchema, EntityReceiptDisbursementTotalsPageSchema } from '../components'

export const totalsHandler = new Hono()
  .get(
    '/totals/by_entity/',
    describeRoute({
      description:
        '\nProvides cumulative receipt totals by entity type, over a two year cycle. Totals are adjusted to avoid double counting.\n\nThis is [the sql](https://github.com/fecgov/openFEC/blob/develop/data/migrations/V41__large_aggregates.sql) that creates these calculations.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(EntityReceiptDisbursementTotalsPageSchema) },
          },
          description: '',
        },
      },
      tags: ['financial'],
    }),
    validator(
      'query',
      z.object({
        cycle: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        sort: z.string().default('end_date').exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/totals/:entity_type/',
    describeRoute({
      description:
        "\nThis endpoint provides information about a committee's Form 3, Form 3X, or Form 3P financial reports,\nwhich are aggregated by two-year period. We refer to two-year periods as a `cycle`.\n\nThe cycle is named after the even-numbered year and includes the year before it. To obtain\ntotals from 2013 and 2014, you would use 2014. In odd-numbered years, the current cycle\nis the next year — for example, in 2015, the current cycle is 2016.\n\nFor presidential and Senate candidates, multiple two-year cycles exist between elections.\n\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CommitteeTotalsPageSchema) } },
          description: '',
        },
      },
      tags: ['financial'],
    }),
    validator(
      'param',
      z.object({
        entity_type: z.enum([
          'presidential',
          'pac',
          'party',
          'pac-party',
          'house-senate',
          'ie-only',
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        max_first_f1_date: z.iso.date().exactOptional(),
        min_receipts: z.string().exactOptional(),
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
        filing_frequency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
          )
          .exactOptional(),
        max_receipts: z.string().exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        min_last_debts_owed_by_committee: z.string().exactOptional(),
        max_last_cash_on_hand_end_period: z.string().exactOptional(),
        treasurer_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sponsor_candidate_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        max_disbursements: z.string().exactOptional(),
        committee_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        committee_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        max_last_debts_owed_by_committee: z.string().exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        committee_designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        min_first_f1_date: z.iso.date().exactOptional(),
        organization_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          )
          .exactOptional(),
        sort: z.string().default('-cycle').exactOptional(),
        min_disbursements: z.string().exactOptional(),
        min_last_cash_on_hand_end_period: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
