import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CandidateDetailPageSchema,
  CandidateHistoryPageSchema,
  CommitteeDetailPageSchema,
  CommitteeHistoryProfilePageSchema,
  CommitteeReportsPageSchema,
  CommitteeTotalsPageSchema,
  FilingsPageSchema,
} from '../components'

export const committeeHandler = new Hono()
  .get(
    '/committee/:committee_id/',
    describeRoute({
      description:
        '\nThis endpoint is useful for finding detailed information about a particular committee or\nfiler. Use the `committee_id` to find the most recent information about the committee.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CommitteeDetailPageSchema) } },
          description: '',
        },
      },
      tags: ['committee'],
    }),
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
        designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          )
          .exactOptional(),
        committee_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                '',
                'C',
                'D',
                'E',
                'H',
                'I',
                'N',
                'O',
                'P',
                'Q',
                'S',
                'U',
                'V',
                'W',
                'X',
                'Y',
                'Z',
              ]),
            ),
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
        filing_frequency: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
          )
          .exactOptional(),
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
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        organization_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          )
          .exactOptional(),
        sort: z.string().default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:committee_id/candidates/',
    describeRoute({
      description:
        '\nThis endpoint is useful for finding detailed information about a particular candidate. Use the\n`candidate_id` to find the most recent information about that candidate.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CandidateDetailPageSchema) } },
          description: '',
        },
      },
      tags: ['candidate'],
    }),
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
        office: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'H', 'S', 'P'])),
          )
          .exactOptional(),
        candidate_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'C', 'F', 'N', 'P'])),
          )
          .exactOptional(),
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
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        district: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        year: z.string().exactOptional(),
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        federal_funds_flag: z.stringbool().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort: z.string().default('name').exactOptional(),
        has_raised_funds: z.stringbool().exactOptional(),
        election_year: z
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
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        incumbent_challenge: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'I', 'C', 'O'])),
          )
          .exactOptional(),
        party: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:committee_id/candidates/history/',
    describeRoute({
      description:
        "\nFind out a candidate's characteristics over time. This is particularly useful if the\ncandidate runs for the same office in different districts or you want to know more about a candidate's\nprevious races.\n\nThis information is organized by `candidate_id`, so it won't help you find a candidate\nwho ran for different offices over time; candidates get a new ID for each office.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CandidateHistoryPageSchema) } },
          description: '',
        },
      },
      tags: ['candidate'],
    }),
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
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
        sort: z.string().default('-two_year_period').exactOptional(),
        election_full: z.stringbool().default(true).exactOptional(),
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
    '/committee/:committee_id/candidates/history/:cycle/',
    describeRoute({
      description:
        "\nFind out a candidate's characteristics over time. This is particularly useful if the\ncandidate runs for the same office in different districts or you want to know more about a candidate's\nprevious races.\n\nThis information is organized by `candidate_id`, so it won't help you find a candidate\nwho ran for different offices over time; candidates get a new ID for each office.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CandidateHistoryPageSchema) } },
          description: '',
        },
      },
      tags: ['candidate'],
    }),
    validator(
      'param',
      z.object({
        committee_id: z.string(),
        cycle: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        api_key: z.string().default('DEMO_KEY'),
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
        sort: z.string().default('-two_year_period').exactOptional(),
        election_full: z.stringbool().default(true).exactOptional(),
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
    '/committee/:committee_id/filings/',
    describeRoute({
      description:
        '\nAll official records and reports filed by or delivered to the FEC.\n\nNote: because the filings data includes many records, counts for large\nresult sets are approximate; you will want to page through the records until no records are returned.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(FilingsPageSchema) } },
          description: '',
        },
      },
      tags: ['filings'],
    }),
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
        office: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'H', 'S', 'P'])),
          )
          .exactOptional(),
        file_number: z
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
        form_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        district: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        document_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        amendment_indicator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
          )
          .exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        is_amended: z.stringbool().exactOptional(),
        filer_type: z.enum(['e-file', 'paper']).exactOptional(),
        max_receipt_date: z.iso.date().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        primary_general_indicator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        request_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        report_year: z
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
        form_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        committee_type: z.string().exactOptional(),
        beginning_image_number: z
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
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['-receipt_date'])
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        q_filer: z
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
        party: z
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
  .get(
    '/committee/:committee_id/history/',
    describeRoute({
      description:
        "\nExplore a filer's characteristics over time. This can be particularly useful if the\ncommittees change treasurers, designation, or `committee_type`.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CommitteeHistoryProfilePageSchema) } },
          description: '',
        },
      },
      tags: ['committee'],
    }),
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
        designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          )
          .exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        election_full: z.stringbool().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().default('-cycle').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:committee_id/history/:cycle/',
    describeRoute({
      description:
        "\nExplore a filer's characteristics over time. This can be particularly useful if the\ncommittees change treasurers, designation, or `committee_type`.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CommitteeHistoryProfilePageSchema) } },
          description: '',
        },
      },
      tags: ['committee'],
    }),
    validator(
      'param',
      z.object({
        committee_id: z.string(),
        cycle: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          )
          .exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        election_full: z.stringbool().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().default('-cycle').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:committee_id/reports/',
    describeRoute({
      description:
        "\nEach report represents the summary information from Form 3, Form 3X and Form 3P.\nThese reports have key statistics that illuminate the financial status of a given committee.\nThings like cash on hand, debts owed by committee, total receipts, and total disbursements\nare especially helpful for understanding a committee's financial dealings.\n\nBy default, this endpoint includes both amended and final versions of each report. To restrict\nto only the final versions of each report, use `is_amended=false`; to retrieve only reports that\nhave been amended, use `is_amended=true`.\n\nSeveral different reporting structures exist, depending on the type of organization that\nsubmits financial information. To see an example of these reporting requirements,\nlook at the summary and detailed summary pages of Form 3, Form 3X, and Form 3P.\n\nDISCLAIMER: The field labels contained within this resource are subject to change.  We are attempting to succinctly\nlabel these fields while conveying clear meaning to ensure accessibility for all users.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CommitteeReportsPageSchema) } },
          description: '',
        },
      },
      tags: ['financial'],
    }),
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
        min_debts_owed_amount: z.string().exactOptional(),
        max_disbursements_amount: z.string().exactOptional(),
        max_total_contributions: z.string().exactOptional(),
        max_debts_owed_expenditures: z.string().exactOptional(),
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
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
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
        max_receipts_amount: z.string().exactOptional(),
        max_cash_on_hand_end_period_amount: z.string().exactOptional(),
        is_amended: z.stringbool().exactOptional(),
        min_disbursements_amount: z.string().exactOptional(),
        max_party_coordinated_expenditures: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        max_independent_expenditures: z.string().exactOptional(),
        min_receipts_amount: z.string().exactOptional(),
        min_party_coordinated_expenditures: z.string().exactOptional(),
        candidate_id: z.string().exactOptional(),
        beginning_image_number: z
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
        type: z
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
        min_total_contributions: z.string().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_cash_on_hand_end_period_amount: z.string().exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        min_independent_expenditures: z.string().exactOptional(),
        report_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:committee_id/totals/',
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
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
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
        sort: z.string().default('-cycle').exactOptional(),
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
