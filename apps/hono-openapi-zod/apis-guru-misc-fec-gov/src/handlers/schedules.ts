import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommitteeHistorySchema,
  IETotalsByCandidatePageSchema,
  OffsetInfoSchema,
  ScheduleAByEmployerPageSchema,
  ScheduleAByOccupationPageSchema,
  ScheduleABySizeCandidatePageSchema,
  ScheduleABySizePageSchema,
  ScheduleAByStateCandidatePageSchema,
  ScheduleAByStatePageSchema,
  ScheduleAByStateRecipientTotalsPageSchema,
  ScheduleAByZipPageSchema,
  ScheduleAEfilePageSchema,
  ScheduleAPageSchema,
  ScheduleBByPurposePageSchema,
  ScheduleBByRecipientIDPageSchema,
  ScheduleBByRecipientPageSchema,
  ScheduleBEfilePageSchema,
  ScheduleBPageSchema,
  ScheduleEByCandidatePageSchema,
  ScheduleEEfilePageSchema,
  ScheduleEPageSchema,
} from '../components'

export const schedulesHandler = new Hono()
  .get(
    '/schedules/schedule_a/',
    describeRoute({
      description:
        '\nThis description is for both ​`/schedules​/schedule_a​/` and ​ `/schedules​/schedule_a​/{sub_id}​/`.\n\nThis endpoint provides itemized receipts. Schedule A records describe itemized receipts, including contributions from individuals. If you are interested in contributions from an individual, use the `/schedules/schedule_a/` endpoint. For a more complete description of all Schedule A records visit [About receipts data](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/about-receipts-data/). If you are interested in our "is_individual" methodology visit our [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology/).\n\n​The `/schedules​/schedule_a​/` endpoint is not paginated by page number. This endpoint uses keyset pagination to improve query performance and these indices are required to properly page through this large dataset. To request the next page, you should append the values found in the `last_indexes` object from pagination to the URL of your last request as additional parameters. \nFor example, when sorting by `contribution_receipt_date`, you might receive a page of results with the two scenarios of following pagination information:\n\ncase #1:\n```\npagination: {\n    pages: 2152643,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880619",\n        last_contribution_receipt_date: "2014-01-01"\n    }\n}\n```\n<br/>\ncase #2 (results which include contribution_receipt_date = NULL):\n\n```\npagination: {\n    pages: 2152644,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880639",\n        sort_null_only: True\n    }\n}\n```\nTo fetch the next page of sorted results, append `last_index=230880619` and `last_contribution_receipt_date=2014-01-01` to the URL and when reaching `contribution_receipt_date=NULL`, append `last_index=230880639` and `sort_null_only=True`. We strongly advise paging through these results using sort indices. The default sort is acending by `contribution_receipt_date` (`deprecated`, will be descending). If you do not page using sort indices, some transactions may be unintentionally filtered out.\n\nCalls to ​`/schedules​/schedule_a​/` may return many records. For large result sets, the record counts found in the pagination object are approximate; you will need to page through the records until no records are returned.\n\nTo avoid throwing the "out of range" exception on the last page, one recommandation is to use total count and `per_page` to control the traverse loop of results.\n\n​The `/schedules​/schedule_a​/{sub_id}​/` endpoint returns a single transaction, but it does include a pagination object class. Please ignore the information in that object class.\n\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleAPageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        max_load_date: z.iso.date().exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        contributor_occupation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_committee_designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        is_individual: z.stringbool().exactOptional(),
        line_number: z.string().exactOptional(),
        contributor_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['individual', 'committee'])),
          )
          .exactOptional(),
        recipient_committee_type: z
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        contributor_zip: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        last_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        last_contribution_receipt_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        contributor_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_committee_org_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          )
          .exactOptional(),
        contributor_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('-contribution_receipt_date').exactOptional(),
        two_year_transaction_period: z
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
        min_date: z.iso.date().exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_employer: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_load_date: z.iso.date().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        last_contribution_receipt_date: z.iso.date().exactOptional(),
        min_image_number: z.string().exactOptional(),
        contributor_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_employer/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s employer name. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleAByEmployerPageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        employer: z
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
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_occupation/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s occupation. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleAByOccupationPageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        occupation: z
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
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_size/',
    describeRoute({
      description:
        '\nThis endpoint provides individual contributions received by a committee, aggregated by size:\n\n```\n - $200 and under\n - $200.01 - $499.99\n - $500 - $999.99\n - $1000 - $1999.99\n - $2000 +\n```\n\nThe $200.00 and under category includes contributions of $200 or less combined with unitemized individual contributions.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleABySizePageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        size: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(200),
                  z.literal(500),
                  z.literal(1000),
                  z.literal(2000),
                ]),
              ),
            ),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_size/by_candidate/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by size of contribution and candidate. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleABySizeCandidatePageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        candidate_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        cycle: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        ),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s state. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleAByStatePageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        hide_null: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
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
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        sort: z.string().default('-total').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/by_candidate/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by contributor’s state and candidate. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(ScheduleAByStateCandidatePageSchema) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        candidate_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        cycle: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        ),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/by_candidate/totals/',
    describeRoute({
      description:
        '\nItemized individual contributions aggregated by contributor’s state, candidate, committee type and cycle. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(ScheduleAByStateCandidatePageSchema) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        candidate_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        cycle: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        ),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_state/totals/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by contributor’s state, committee type and cycle. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(ScheduleAByStateRecipientTotalsPageSchema) },
          },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        committee_type: z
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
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
        sort: z.string().default('cycle').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/by_zip/',
    describeRoute({
      description:
        '\nThis endpoint provides itemized individual contributions received by a committee, aggregated by the contributor’s ZIP code. If you are interested in our “is_individual” methodology, review the [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology). Unitemized individual contributions are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleAByZipPageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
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
        zip: z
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/efile/',
    describeRoute({
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleAEfilePageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator(
      'query',
      z.object({
        max_amount: z.string().exactOptional(),
        contributor_occupation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        line_number: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        contributor_city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_state: z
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
        sort: z.string().default('-contribution_receipt_date').exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        contributor_employer: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        contributor_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_image_number: z.string().exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_a/:sub_id/',
    describeRoute({
      description:
        '\nThis description is for both ​`/schedules​/schedule_a​/` and ​ `/schedules​/schedule_a​/{sub_id}​/`.\n\nThis endpoint provides itemized receipts. Schedule A records describe itemized receipts, including contributions from individuals. If you are interested in contributions from an individual, use the `/schedules/schedule_a/` endpoint. For a more complete description of all Schedule A records visit [About receipts data](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/about-receipts-data/). If you are interested in our "is_individual" methodology visit our [methodology page](https://www.fec.gov/campaign-finance-data/about-campaign-finance-data/methodology/).\n\n​The `/schedules​/schedule_a​/` endpoint is not paginated by page number. This endpoint uses keyset pagination to improve query performance and these indices are required to properly page through this large dataset. To request the next page, you should append the values found in the `last_indexes` object from pagination to the URL of your last request as additional parameters. \nFor example, when sorting by `contribution_receipt_date`, you might receive a page of results with the two scenarios of following pagination information:\n\ncase #1:\n```\npagination: {\n    pages: 2152643,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880619",\n        last_contribution_receipt_date: "2014-01-01"\n    }\n}\n```\n<br/>\ncase #2 (results which include contribution_receipt_date = NULL):\n\n```\npagination: {\n    pages: 2152644,\n    per_page: 20,\n    count: 43052850,\n    last_indexes: {\n        last_index: "230880639",\n        sort_null_only: True\n    }\n}\n```\nTo fetch the next page of sorted results, append `last_index=230880619` and `last_contribution_receipt_date=2014-01-01` to the URL and when reaching `contribution_receipt_date=NULL`, append `last_index=230880639` and `sort_null_only=True`. We strongly advise paging through these results using sort indices. The default sort is acending by `contribution_receipt_date` (`deprecated`, will be descending). If you do not page using sort indices, some transactions may be unintentionally filtered out.\n\nCalls to ​`/schedules​/schedule_a​/` may return many records. For large result sets, the record counts found in the pagination object are approximate; you will need to page through the records until no records are returned.\n\nTo avoid throwing the "out of range" exception on the last page, one recommandation is to use total count and `per_page` to control the traverse loop of results.\n\n​The `/schedules​/schedule_a​/{sub_id}​/` endpoint returns a single transaction, but it does include a pagination object class. Please ignore the information in that object class.\n\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleAPageSchema) } },
          description: '',
        },
      },
      tags: ['receipts'],
    }),
    validator('param', z.object({ sub_id: z.string() })),
    validator(
      'query',
      z.object({
        max_load_date: z.iso.date().exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        contributor_occupation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_committee_designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        is_individual: z.stringbool().exactOptional(),
        line_number: z.string().exactOptional(),
        contributor_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['individual', 'committee'])),
          )
          .exactOptional(),
        recipient_committee_type: z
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        contributor_zip: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        last_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        last_contribution_receipt_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        contributor_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_committee_org_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          )
          .exactOptional(),
        contributor_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('-contribution_receipt_date').exactOptional(),
        two_year_transaction_period: z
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
        min_date: z.iso.date().exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contributor_employer: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_load_date: z.iso.date().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        last_contribution_receipt_date: z.iso.date().exactOptional(),
        min_image_number: z.string().exactOptional(),
        contributor_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/',
    describeRoute({
      description:
        '\nSchedule B filings describe itemized disbursements. This data\nexplains how committees and other filers spend their money. These figures are\nreported as part of forms F3, F3X and F3P.\n\nThe data is divided in two-year periods, called `two_year_transaction_period`, which\nis derived from the `report_year` submitted of the corresponding form. If no value is supplied, the results will\ndefault to the most recent two-year period that is named after the ending,\neven-numbered year.\n\nDue to the large quantity of Schedule B filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `disbursement_date`, you might receive a page of\nresults with the following pagination information:\n\n```\npagination: {\n    pages: 965191,\n    per_page: 20,\n    count: 19303814,\n    last_indexes: {\n        last_index: "230906248",\n        last_disbursement_date: "2014-07-04"\n    }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=230906248` and\n`last_disbursement_date=2014-07-04` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date, e.g.\n`last_disbursement_date`), otherwise some resources may be unintentionally filtered out.\nThis resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule B data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleBPageSchema) } },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      z.object({
        disbursement_description: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        last_disbursement_date: z.iso.date().exactOptional(),
        line_number: z.string().exactOptional(),
        spender_committee_designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          )
          .exactOptional(),
        last_disbursement_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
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
        last_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        spender_committee_type: z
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
        sort: z.string().default('-disbursement_date').exactOptional(),
        two_year_transaction_period: z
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
        min_date: z.iso.date().exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        disbursement_purpose_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_image_number: z.string().exactOptional(),
        spender_committee_org_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        recipient_committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/by_purpose/',
    describeRoute({
      description:
        '\nSchedule B disbursements aggregated by disbursement purpose category. To avoid double counting,\nmemoed items are not included.\nPurpose is a combination of transaction codes, category codes and disbursement description.\nInspect the `disbursement_purpose` sql function within the migrations for more details.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleBByPurposePageSchema) } },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      z.object({
        purpose: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/by_recipient/',
    describeRoute({
      description:
        '\nSchedule B disbursements aggregated by recipient name. To avoid double counting,\nmemoed items are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleBByRecipientPageSchema) } },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      z.object({
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        recipient_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/by_recipient_id/',
    describeRoute({
      description:
        '\nSchedule B disbursements aggregated by recipient committee ID, if applicable.\nTo avoid double counting, memoed items are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleBByRecipientIDPageSchema) } },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      z.object({
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        recipient_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/efile/',
    describeRoute({
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleBEfilePageSchema) } },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator(
      'query',
      z.object({
        disbursement_description: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_amount: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        sort: z.string().default('-disbursement_date').exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        recipient_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_b/:sub_id/',
    describeRoute({
      description:
        '\nSchedule B filings describe itemized disbursements. This data\nexplains how committees and other filers spend their money. These figures are\nreported as part of forms F3, F3X and F3P.\n\nThe data is divided in two-year periods, called `two_year_transaction_period`, which\nis derived from the `report_year` submitted of the corresponding form. If no value is supplied, the results will\ndefault to the most recent two-year period that is named after the ending,\neven-numbered year.\n\nDue to the large quantity of Schedule B filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `disbursement_date`, you might receive a page of\nresults with the following pagination information:\n\n```\npagination: {\n    pages: 965191,\n    per_page: 20,\n    count: 19303814,\n    last_indexes: {\n        last_index: "230906248",\n        last_disbursement_date: "2014-07-04"\n    }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=230906248` and\n`last_disbursement_date=2014-07-04` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date, e.g.\n`last_disbursement_date`), otherwise some resources may be unintentionally filtered out.\nThis resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule B data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleBPageSchema) } },
          description: '',
        },
      },
      tags: ['disbursements'],
    }),
    validator('param', z.object({ sub_id: z.string() })),
    validator(
      'query',
      z.object({
        disbursement_description: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        last_disbursement_date: z.iso.date().exactOptional(),
        line_number: z.string().exactOptional(),
        spender_committee_designation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          )
          .exactOptional(),
        last_disbursement_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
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
        last_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        spender_committee_type: z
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
        sort: z.string().default('-disbursement_date').exactOptional(),
        two_year_transaction_period: z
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
        min_date: z.iso.date().exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        disbursement_purpose_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        recipient_city: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_image_number: z.string().exactOptional(),
        spender_committee_org_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        recipient_committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_c/',
    describeRoute({
      description:
        '\nSchedule C shows all loans, endorsements and loan guarantees a committee\nreceives or makes.\n\nThe committee continues to report the loan until it is repaid.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pagination: OffsetInfoSchema.exactOptional(),
                  results: z
                    .array(
                      z.object({
                        action_code: z.string().nullable().exactOptional(),
                        action_code_full: z.string().nullable().exactOptional(),
                        candidate_first_name: z.string().nullable().exactOptional(),
                        candidate_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                          })
                          .exactOptional(),
                        candidate_last_name: z.string().nullable().exactOptional(),
                        candidate_middle_name: z.string().nullable().exactOptional(),
                        candidate_name: z
                          .string()
                          .nullable()
                          .meta({ description: 'Name of candidate running for office' })
                          .exactOptional(),
                        candidate_office: z.string().nullable().exactOptional(),
                        candidate_office_district: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
                          })
                          .exactOptional(),
                        candidate_office_full: z.string().nullable().exactOptional(),
                        candidate_office_state: z.string().nullable().exactOptional(),
                        candidate_office_state_full: z.string().nullable().exactOptional(),
                        candidate_prefix: z.string().nullable().exactOptional(),
                        candidate_suffix: z.string().nullable().exactOptional(),
                        committee: CommitteeHistorySchema.exactOptional(),
                        committee_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                          })
                          .exactOptional(),
                        cycle: z.int32().nullable().exactOptional(),
                        due_date_terms: z.string().nullable().exactOptional(),
                        election_type: z.string().nullable().exactOptional(),
                        election_type_full: z.string().nullable().exactOptional(),
                        entity_type: z.string().nullable().exactOptional(),
                        entity_type_full: z.string().nullable().exactOptional(),
                        fec_committee_id: z.string().nullable().exactOptional(),
                        fec_election_type_full: z.string().nullable().exactOptional(),
                        fec_election_type_year: z.string().nullable().exactOptional(),
                        file_number: z.int32().nullable().exactOptional(),
                        filing_form: z.string().nullable().exactOptional(),
                        image_number: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                          })
                          .exactOptional(),
                        incurred_date: z.iso.date().nullable().exactOptional(),
                        interest_rate_terms: z.string().nullable().exactOptional(),
                        line_number: z.string().nullable().exactOptional(),
                        link_id: z.int32().nullable().exactOptional(),
                        load_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                        loan_balance: z.float32().nullable().exactOptional(),
                        loan_source_city: z.string().nullable().exactOptional(),
                        loan_source_first_name: z.string().nullable().exactOptional(),
                        loan_source_last_name: z.string().nullable().exactOptional(),
                        loan_source_middle_name: z.string().nullable().exactOptional(),
                        loan_source_name: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Source of the loan (i.e., bank loan, brokerage account, credit card, home equity line of credit,               other line of credit, or personal funds of the candidate',
                          })
                          .exactOptional(),
                        loan_source_prefix: z.string().nullable().exactOptional(),
                        loan_source_state: z.string().nullable().exactOptional(),
                        loan_source_street_1: z.string().nullable().exactOptional(),
                        loan_source_street_2: z.string().nullable().exactOptional(),
                        loan_source_suffix: z.string().nullable().exactOptional(),
                        loan_source_zip: z.int32().nullable().exactOptional(),
                        memo_code: z.string().nullable().exactOptional(),
                        memo_text: z.string().nullable().exactOptional(),
                        original_loan_amount: z.float32().nullable().exactOptional(),
                        original_sub_id: z.int32().nullable().exactOptional(),
                        payment_to_date: z.float32().nullable().exactOptional(),
                        pdf_url: z.string().exactOptional(),
                        personally_funded: z.string().nullable().exactOptional(),
                        report_type: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                          })
                          .exactOptional(),
                        report_year: z
                          .int32()
                          .nullable()
                          .meta({
                            description:
                              '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                          })
                          .exactOptional(),
                        schedule_a_line_number: z.int32().nullable().exactOptional(),
                        schedule_type: z.string().nullable().exactOptional(),
                        schedule_type_full: z.string().nullable().exactOptional(),
                        secured_ind: z.string().nullable().exactOptional(),
                        sub_id: z.string().exactOptional(),
                        transaction_id: z.string().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['loans'],
    }),
    validator(
      'query',
      z.object({
        min_incurred_date: z.iso.date().exactOptional(),
        candidate_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.stringbool().default(true).exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        line_number: z.string().exactOptional(),
        max_incurred_date: z.iso.date().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        last_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        loan_source_name: z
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
        sort: z.string().default('-incurred_date').exactOptional(),
        max_payment_to_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        min_payment_to_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_image_number: z.string().exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_c/:sub_id/',
    describeRoute({
      description:
        '\nSchedule C shows all loans, endorsements and loan guarantees a committee\nreceives or makes.\n\nThe committee continues to report the loan until it is repaid.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pagination: OffsetInfoSchema.exactOptional(),
                  results: z
                    .array(
                      z.object({
                        action_code: z.string().nullable().exactOptional(),
                        action_code_full: z.string().nullable().exactOptional(),
                        candidate_first_name: z.string().nullable().exactOptional(),
                        candidate_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                          })
                          .exactOptional(),
                        candidate_last_name: z.string().nullable().exactOptional(),
                        candidate_middle_name: z.string().nullable().exactOptional(),
                        candidate_name: z
                          .string()
                          .nullable()
                          .meta({ description: 'Name of candidate running for office' })
                          .exactOptional(),
                        candidate_office: z.string().nullable().exactOptional(),
                        candidate_office_district: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
                          })
                          .exactOptional(),
                        candidate_office_full: z.string().nullable().exactOptional(),
                        candidate_office_state: z.string().nullable().exactOptional(),
                        candidate_office_state_full: z.string().nullable().exactOptional(),
                        candidate_prefix: z.string().nullable().exactOptional(),
                        candidate_suffix: z.string().nullable().exactOptional(),
                        committee: CommitteeHistorySchema.exactOptional(),
                        committee_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                          })
                          .exactOptional(),
                        cycle: z.int32().nullable().exactOptional(),
                        due_date_terms: z.string().nullable().exactOptional(),
                        election_type: z.string().nullable().exactOptional(),
                        election_type_full: z.string().nullable().exactOptional(),
                        entity_type: z.string().nullable().exactOptional(),
                        entity_type_full: z.string().nullable().exactOptional(),
                        fec_committee_id: z.string().nullable().exactOptional(),
                        fec_election_type_full: z.string().nullable().exactOptional(),
                        fec_election_type_year: z.string().nullable().exactOptional(),
                        file_number: z.int32().nullable().exactOptional(),
                        filing_form: z.string().nullable().exactOptional(),
                        image_number: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                          })
                          .exactOptional(),
                        incurred_date: z.iso.date().nullable().exactOptional(),
                        interest_rate_terms: z.string().nullable().exactOptional(),
                        line_number: z.string().nullable().exactOptional(),
                        link_id: z.int32().nullable().exactOptional(),
                        load_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                        loan_balance: z.float32().nullable().exactOptional(),
                        loan_source_city: z.string().nullable().exactOptional(),
                        loan_source_first_name: z.string().nullable().exactOptional(),
                        loan_source_last_name: z.string().nullable().exactOptional(),
                        loan_source_middle_name: z.string().nullable().exactOptional(),
                        loan_source_name: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Source of the loan (i.e., bank loan, brokerage account, credit card, home equity line of credit,               other line of credit, or personal funds of the candidate',
                          })
                          .exactOptional(),
                        loan_source_prefix: z.string().nullable().exactOptional(),
                        loan_source_state: z.string().nullable().exactOptional(),
                        loan_source_street_1: z.string().nullable().exactOptional(),
                        loan_source_street_2: z.string().nullable().exactOptional(),
                        loan_source_suffix: z.string().nullable().exactOptional(),
                        loan_source_zip: z.int32().nullable().exactOptional(),
                        memo_code: z.string().nullable().exactOptional(),
                        memo_text: z.string().nullable().exactOptional(),
                        original_loan_amount: z.float32().nullable().exactOptional(),
                        original_sub_id: z.int32().nullable().exactOptional(),
                        payment_to_date: z.float32().nullable().exactOptional(),
                        pdf_url: z.string().exactOptional(),
                        personally_funded: z.string().nullable().exactOptional(),
                        report_type: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                          })
                          .exactOptional(),
                        report_year: z
                          .int32()
                          .nullable()
                          .meta({
                            description:
                              '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                          })
                          .exactOptional(),
                        schedule_a_line_number: z.int32().nullable().exactOptional(),
                        schedule_type: z.string().nullable().exactOptional(),
                        schedule_type_full: z.string().nullable().exactOptional(),
                        secured_ind: z.string().nullable().exactOptional(),
                        sub_id: z.string().exactOptional(),
                        transaction_id: z.string().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['loans'],
    }),
    validator('param', z.object({ sub_id: z.string() })),
    validator(
      'query',
      z.object({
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
        sort: z.string().exactOptional(),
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
    '/schedules/schedule_d/',
    describeRoute({
      description:
        '\nSchedule D, it shows debts and obligations owed to or by the committee that are\nrequired to be disclosed.\n\n\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pagination: OffsetInfoSchema.exactOptional(),
                  results: z
                    .array(
                      z.object({
                        action_code: z.string().nullable().exactOptional(),
                        action_code_full: z.string().nullable().exactOptional(),
                        amount_incurred_period: z.float32().nullable().exactOptional(),
                        candidate_first_name: z.string().nullable().exactOptional(),
                        candidate_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                          })
                          .exactOptional(),
                        candidate_last_name: z.string().nullable().exactOptional(),
                        candidate_name: z
                          .string()
                          .nullable()
                          .meta({ description: 'Name of candidate running for office' })
                          .exactOptional(),
                        candidate_office: z.string().nullable().exactOptional(),
                        candidate_office_district: z.string().nullable().exactOptional(),
                        candidate_office_state: z.string().nullable().exactOptional(),
                        candidate_office_state_full: z.string().nullable().exactOptional(),
                        committee: CommitteeHistorySchema.exactOptional(),
                        committee_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                          })
                          .exactOptional(),
                        committee_name: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
                          })
                          .exactOptional(),
                        conduit_committee_city: z.string().nullable().exactOptional(),
                        conduit_committee_id: z.string().nullable().exactOptional(),
                        conduit_committee_name: z.string().nullable().exactOptional(),
                        conduit_committee_state: z.string().nullable().exactOptional(),
                        conduit_committee_street1: z.string().nullable().exactOptional(),
                        conduit_committee_street2: z.string().nullable().exactOptional(),
                        conduit_committee_zip: z.int32().nullable().exactOptional(),
                        creditor_debtor_city: z.string().nullable().exactOptional(),
                        creditor_debtor_first_name: z.string().nullable().exactOptional(),
                        creditor_debtor_id: z.string().nullable().exactOptional(),
                        creditor_debtor_last_name: z.string().nullable().exactOptional(),
                        creditor_debtor_middle_name: z.string().nullable().exactOptional(),
                        creditor_debtor_name: z.string().nullable().exactOptional(),
                        creditor_debtor_prefix: z.string().nullable().exactOptional(),
                        creditor_debtor_state: z.string().nullable().exactOptional(),
                        creditor_debtor_street1: z.string().nullable().exactOptional(),
                        creditor_debtor_street2: z.string().nullable().exactOptional(),
                        creditor_debtor_suffix: z.string().nullable().exactOptional(),
                        election_cycle: z.int32().nullable().exactOptional(),
                        entity_type: z.string().nullable().exactOptional(),
                        file_number: z.int32().nullable().exactOptional(),
                        filing_form: z.string().nullable().exactOptional(),
                        image_number: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                          })
                          .exactOptional(),
                        line_number: z.string().nullable().exactOptional(),
                        link_id: z.int32().nullable().exactOptional(),
                        load_date: z.iso.date().nullable().exactOptional(),
                        nature_of_debt: z.string().nullable().exactOptional(),
                        original_sub_id: z.int32().nullable().exactOptional(),
                        outstanding_balance_beginning_of_period: z
                          .float32()
                          .nullable()
                          .exactOptional(),
                        outstanding_balance_close_of_period: z.float32().nullable().exactOptional(),
                        payment_period: z.float32().nullable().exactOptional(),
                        pdf_url: z.string().exactOptional(),
                        report_type: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                          })
                          .exactOptional(),
                        report_year: z
                          .int32()
                          .nullable()
                          .meta({
                            description:
                              '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                          })
                          .exactOptional(),
                        schedule_type: z.string().nullable().exactOptional(),
                        schedule_type_full: z.string().nullable().exactOptional(),
                        sub_id: z.string().exactOptional(),
                        transaction_id: z.string().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['debts'],
    }),
    validator(
      'query',
      z.object({
        creditor_debtor_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        max_amount_outstanding_beginning: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        min_payment_period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max_amount_incurred: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        nature_of_debt: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        max_amount_outstanding_close: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        candidate_id: z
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
        min_date: z.iso.date().exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount_outstanding_close: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        max_payment_period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        min_image_number: z.string().exactOptional(),
        min_amount_incurred: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('load_date').exactOptional(),
        min_amount_outstanding_beginning: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_d/:sub_id/',
    describeRoute({
      description:
        '\nSchedule D, it shows debts and obligations owed to or by the committee that are\nrequired to be disclosed.\n\n\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pagination: OffsetInfoSchema.exactOptional(),
                  results: z
                    .array(
                      z.object({
                        action_code: z.string().nullable().exactOptional(),
                        action_code_full: z.string().nullable().exactOptional(),
                        amount_incurred_period: z.float32().nullable().exactOptional(),
                        candidate_first_name: z.string().nullable().exactOptional(),
                        candidate_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                          })
                          .exactOptional(),
                        candidate_last_name: z.string().nullable().exactOptional(),
                        candidate_name: z
                          .string()
                          .nullable()
                          .meta({ description: 'Name of candidate running for office' })
                          .exactOptional(),
                        candidate_office: z.string().nullable().exactOptional(),
                        candidate_office_district: z.string().nullable().exactOptional(),
                        candidate_office_state: z.string().nullable().exactOptional(),
                        candidate_office_state_full: z.string().nullable().exactOptional(),
                        committee: CommitteeHistorySchema.exactOptional(),
                        committee_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                          })
                          .exactOptional(),
                        committee_name: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
                          })
                          .exactOptional(),
                        conduit_committee_city: z.string().nullable().exactOptional(),
                        conduit_committee_id: z.string().nullable().exactOptional(),
                        conduit_committee_name: z.string().nullable().exactOptional(),
                        conduit_committee_state: z.string().nullable().exactOptional(),
                        conduit_committee_street1: z.string().nullable().exactOptional(),
                        conduit_committee_street2: z.string().nullable().exactOptional(),
                        conduit_committee_zip: z.int32().nullable().exactOptional(),
                        creditor_debtor_city: z.string().nullable().exactOptional(),
                        creditor_debtor_first_name: z.string().nullable().exactOptional(),
                        creditor_debtor_id: z.string().nullable().exactOptional(),
                        creditor_debtor_last_name: z.string().nullable().exactOptional(),
                        creditor_debtor_middle_name: z.string().nullable().exactOptional(),
                        creditor_debtor_name: z.string().nullable().exactOptional(),
                        creditor_debtor_prefix: z.string().nullable().exactOptional(),
                        creditor_debtor_state: z.string().nullable().exactOptional(),
                        creditor_debtor_street1: z.string().nullable().exactOptional(),
                        creditor_debtor_street2: z.string().nullable().exactOptional(),
                        creditor_debtor_suffix: z.string().nullable().exactOptional(),
                        election_cycle: z.int32().nullable().exactOptional(),
                        entity_type: z.string().nullable().exactOptional(),
                        file_number: z.int32().nullable().exactOptional(),
                        filing_form: z.string().nullable().exactOptional(),
                        image_number: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                          })
                          .exactOptional(),
                        line_number: z.string().nullable().exactOptional(),
                        link_id: z.int32().nullable().exactOptional(),
                        load_date: z.iso.date().nullable().exactOptional(),
                        nature_of_debt: z.string().nullable().exactOptional(),
                        original_sub_id: z.int32().nullable().exactOptional(),
                        outstanding_balance_beginning_of_period: z
                          .float32()
                          .nullable()
                          .exactOptional(),
                        outstanding_balance_close_of_period: z.float32().nullable().exactOptional(),
                        payment_period: z.float32().nullable().exactOptional(),
                        pdf_url: z.string().exactOptional(),
                        report_type: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                          })
                          .exactOptional(),
                        report_year: z
                          .int32()
                          .nullable()
                          .meta({
                            description:
                              '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                          })
                          .exactOptional(),
                        schedule_type: z.string().nullable().exactOptional(),
                        schedule_type_full: z.string().nullable().exactOptional(),
                        sub_id: z.string().exactOptional(),
                        transaction_id: z.string().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['debts'],
    }),
    validator('param', z.object({ sub_id: z.string() })),
    validator(
      'query',
      z.object({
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
        sort: z.string().default('load_date').exactOptional(),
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
    '/schedules/schedule_e/',
    describeRoute({
      description:
        '\nSchedule E covers the line item expenditures for independent expenditures. For example, if a super PAC\nbought ads on TV to oppose a federal candidate, each ad purchase would be recorded here with\nthe expenditure amount, name and id of the candidate, and whether the ad supported or opposed the candidate.\n\nAn independent expenditure is an expenditure for a communication "expressly advocating the election or\ndefeat of a clearly identified candidate that is not made in cooperation, consultation, or concert with,\nor at the request or suggestion of, a candidate, a candidate’s authorized committee, or their agents, or\na political party or its agents."\n\nAggregates by candidate do not include 24 and 48 hour reports. This ensures we don\'t double count expenditures\nand the totals are more accurate. You can still find the information from 24 and 48 hour reports in\n`/schedule/schedule_e/`.\n\nDue to the large quantity of Schedule E filings, this endpoint is not paginated by\npage number. Instead, you can request the next page of results by adding the values in\nthe `last_indexes` object from `pagination` to the URL of your last request. For\nexample, when sorting by `expenditure_amount`, you might receive a page of\nresults with the following pagination information:\n\n```\n "pagination": {\n    "count": 152623,\n    "last_indexes": {\n      "last_index": "3023037",\n      "last_expenditure_amount": -17348.5\n    },\n    "per_page": 20,\n    "pages": 7632\n  }\n}\n```\n\nTo fetch the next page of sorted results, append `last_index=3023037` and\n`last_expenditure_amount=` to the URL.  We strongly advise paging through\nthese results by using the sort indices (defaults to sort by disbursement date,\ne.g. `last_disbursement_date`), otherwise some resources may be unintentionally\nfiltered out.  This resource uses keyset pagination to improve query performance\nand these indices are required to properly page through this large dataset.\n\nNote: because the Schedule E data includes many records, counts for\nlarge result sets are approximate; you will want to page through the records until no records are returned.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleEPageSchema) } },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      z.object({
        max_dissemination_date: z.iso.date().exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        payee_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        q_spender: z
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
        last_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        min_dissemination_date: z.iso.date().exactOptional(),
        candidate_office_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        filing_form: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        min_filing_date: z.iso.date().exactOptional(),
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
        support_oppose_indicator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['S', 'O'])),
          )
          .exactOptional(),
        candidate_office: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['', 'H', 'S', 'P'])),
          )
          .exactOptional(),
        is_notice: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.stringbool()),
          )
          .exactOptional(),
        line_number: z.string().exactOptional(),
        last_expenditure_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        last_expenditure_date: z.iso.date().exactOptional(),
        candidate_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        last_office_total_ytd: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        last_support_oppose_indicator: z.string().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        candidate_party: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_image_number: z.string().exactOptional(),
        max_filing_date: z.iso.date().exactOptional(),
        candidate_office_district: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_amount: z.string().exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('-expenditure_date').exactOptional(),
        max_date: z.iso.date().exactOptional(),
        most_recent: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_e/by_candidate/',
    describeRoute({
      description:
        '\nSchedule E receipts aggregated by recipient candidate. To avoid double\ncounting, memoed items are not included.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleEByCandidatePageSchema) } },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      z.object({
        office: z.enum(['house', 'senate', 'president']).exactOptional(),
        candidate_id: z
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
        district: z.string().exactOptional(),
        state: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        support_oppose: z.enum(['S', 'O']).exactOptional(),
        election_full: z.stringbool().default(true).exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_e/efile/',
    describeRoute({
      description:
        "\nEfiling endpoints provide real-time campaign finance data received from electronic filers. Efiling endpoints only contain the most recent four months of data and don't contain the processed and coded data that you can find on other endpoints.\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ScheduleEEfilePageSchema) } },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      z.object({
        spender_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_expenditure_date: z.iso.date().exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        max_dissemination_date: z.iso.date().exactOptional(),
        support_oppose_indicator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['S', 'O'])),
          )
          .exactOptional(),
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        candidate_office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
        is_notice: z.stringbool().exactOptional(),
        payee_name: z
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
        candidate_search: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_expenditure_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        min_dissemination_date: z.iso.date().exactOptional(),
        min_filed_date: z.iso.date().exactOptional(),
        candidate_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        candidate_office_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_filed_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        min_expenditure_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        candidate_party: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        max_expenditure_date: z.iso.date().exactOptional(),
        filing_form: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        candidate_office_district: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('-expenditure_date').exactOptional(),
        most_recent: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_e/totals/by_candidate/',
    describeRoute({
      description:
        '\nTotal independent expenditure on supported or opposed candidates by cycle or candidate election year.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(IETotalsByCandidatePageSchema) } },
          description: '',
        },
      },
      tags: ['independent expenditures'],
    }),
    validator(
      'query',
      z.object({
        candidate_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_f/',
    describeRoute({
      description:
        '\nSchedule F, it shows all special expenditures a national or state party committee\nmakes in connection with the general election campaigns of federal candidates.\n\nThese coordinated party expenditures do not count against the contribution limits but are subject to other limits,\nthese limits are detailed in Chapter 7 of the FEC Campaign Guide for Political Party Committees.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pagination: OffsetInfoSchema.exactOptional(),
                  results: z
                    .array(
                      z.object({
                        action_code: z.string().nullable().exactOptional(),
                        action_code_full: z.string().nullable().exactOptional(),
                        aggregate_general_election_expenditure: z
                          .string()
                          .nullable()
                          .exactOptional(),
                        back_reference_schedule_name: z.string().nullable().exactOptional(),
                        back_reference_transaction_id: z.string().nullable().exactOptional(),
                        candidate_first_name: z.string().nullable().exactOptional(),
                        candidate_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                          })
                          .exactOptional(),
                        candidate_last_name: z.string().nullable().exactOptional(),
                        candidate_middle_name: z.string().nullable().exactOptional(),
                        candidate_name: z
                          .string()
                          .nullable()
                          .meta({ description: 'Name of candidate running for office' })
                          .exactOptional(),
                        candidate_office: z.string().nullable().exactOptional(),
                        candidate_office_district: z.string().nullable().exactOptional(),
                        candidate_office_full: z.string().nullable().exactOptional(),
                        candidate_office_state: z.string().nullable().exactOptional(),
                        candidate_office_state_full: z.string().nullable().exactOptional(),
                        candidate_prefix: z.string().nullable().exactOptional(),
                        candidate_suffix: z.string().nullable().exactOptional(),
                        catolog_code: z.string().nullable().exactOptional(),
                        catolog_code_full: z.string().nullable().exactOptional(),
                        committee: CommitteeHistorySchema.exactOptional(),
                        committee_designated_coordinated_expenditure_indicator: z
                          .string()
                          .nullable()
                          .exactOptional(),
                        committee_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                          })
                          .exactOptional(),
                        committee_name: z.string().nullable().exactOptional(),
                        conduit_committee_city: z.string().nullable().exactOptional(),
                        conduit_committee_id: z.string().nullable().exactOptional(),
                        conduit_committee_name: z.string().nullable().exactOptional(),
                        conduit_committee_state: z.string().nullable().exactOptional(),
                        conduit_committee_street1: z.string().nullable().exactOptional(),
                        conduit_committee_street2: z.string().nullable().exactOptional(),
                        conduit_committee_zip: z.int32().nullable().exactOptional(),
                        designated_committee_id: z.string().nullable().exactOptional(),
                        designated_committee_name: z.string().nullable().exactOptional(),
                        election_cycle: z.int32().nullable().exactOptional(),
                        entity_type: z.string().nullable().exactOptional(),
                        entity_type_desc: z.string().nullable().exactOptional(),
                        expenditure_amount: z.int32().nullable().exactOptional(),
                        expenditure_date: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .exactOptional(),
                        expenditure_purpose_full: z.string().nullable().exactOptional(),
                        expenditure_type: z.string().nullable().exactOptional(),
                        expenditure_type_full: z.string().nullable().exactOptional(),
                        file_number: z.int32().nullable().exactOptional(),
                        filing_form: z.string().nullable().exactOptional(),
                        image_number: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                          })
                          .exactOptional(),
                        line_number: z.string().nullable().exactOptional(),
                        link_id: z.int32().nullable().exactOptional(),
                        load_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                        memo_code: z.string().nullable().exactOptional(),
                        memo_code_full: z.string().nullable().exactOptional(),
                        memo_text: z.string().nullable().exactOptional(),
                        original_sub_id: z.int32().nullable().exactOptional(),
                        payee_first_name: z.string().nullable().exactOptional(),
                        payee_last_name: z.string().nullable().exactOptional(),
                        payee_middle_name: z.string().nullable().exactOptional(),
                        payee_name: z.string().nullable().exactOptional(),
                        pdf_url: z.string().exactOptional(),
                        report_type: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                          })
                          .exactOptional(),
                        report_year: z
                          .int32()
                          .nullable()
                          .meta({
                            description:
                              '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                          })
                          .exactOptional(),
                        schedule_type: z.string().nullable().exactOptional(),
                        schedule_type_full: z.string().nullable().exactOptional(),
                        sub_id: z.string().exactOptional(),
                        subordinate_committee: CommitteeHistorySchema.exactOptional(),
                        subordinate_committee_id: z.string().nullable().exactOptional(),
                        transaction_id: z.string().nullable().exactOptional(),
                        unlimited_spending_flag: z.string().nullable().exactOptional(),
                        unlimited_spending_flag_full: z.string().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['party-coordinated expenditures'],
    }),
    validator(
      'query',
      z.object({
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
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
        line_number: z.string().exactOptional(),
        payee_name: z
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
        candidate_id: z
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
        min_date: z.iso.date().exactOptional(),
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_amount: z.string().exactOptional(),
        min_image_number: z.string().exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        image_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('expenditure_date').exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedules/schedule_f/:sub_id/',
    describeRoute({
      description:
        '\nSchedule F, it shows all special expenditures a national or state party committee\nmakes in connection with the general election campaigns of federal candidates.\n\nThese coordinated party expenditures do not count against the contribution limits but are subject to other limits,\nthese limits are detailed in Chapter 7 of the FEC Campaign Guide for Political Party Committees.\n',
      responses: {
        default: {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pagination: OffsetInfoSchema.exactOptional(),
                  results: z
                    .array(
                      z.object({
                        action_code: z.string().nullable().exactOptional(),
                        action_code_full: z.string().nullable().exactOptional(),
                        aggregate_general_election_expenditure: z
                          .string()
                          .nullable()
                          .exactOptional(),
                        back_reference_schedule_name: z.string().nullable().exactOptional(),
                        back_reference_transaction_id: z.string().nullable().exactOptional(),
                        candidate_first_name: z.string().nullable().exactOptional(),
                        candidate_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
                          })
                          .exactOptional(),
                        candidate_last_name: z.string().nullable().exactOptional(),
                        candidate_middle_name: z.string().nullable().exactOptional(),
                        candidate_name: z
                          .string()
                          .nullable()
                          .meta({ description: 'Name of candidate running for office' })
                          .exactOptional(),
                        candidate_office: z.string().nullable().exactOptional(),
                        candidate_office_district: z.string().nullable().exactOptional(),
                        candidate_office_full: z.string().nullable().exactOptional(),
                        candidate_office_state: z.string().nullable().exactOptional(),
                        candidate_office_state_full: z.string().nullable().exactOptional(),
                        candidate_prefix: z.string().nullable().exactOptional(),
                        candidate_suffix: z.string().nullable().exactOptional(),
                        catolog_code: z.string().nullable().exactOptional(),
                        catolog_code_full: z.string().nullable().exactOptional(),
                        committee: CommitteeHistorySchema.exactOptional(),
                        committee_designated_coordinated_expenditure_indicator: z
                          .string()
                          .nullable()
                          .exactOptional(),
                        committee_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
                          })
                          .exactOptional(),
                        committee_name: z.string().nullable().exactOptional(),
                        conduit_committee_city: z.string().nullable().exactOptional(),
                        conduit_committee_id: z.string().nullable().exactOptional(),
                        conduit_committee_name: z.string().nullable().exactOptional(),
                        conduit_committee_state: z.string().nullable().exactOptional(),
                        conduit_committee_street1: z.string().nullable().exactOptional(),
                        conduit_committee_street2: z.string().nullable().exactOptional(),
                        conduit_committee_zip: z.int32().nullable().exactOptional(),
                        designated_committee_id: z.string().nullable().exactOptional(),
                        designated_committee_name: z.string().nullable().exactOptional(),
                        election_cycle: z.int32().nullable().exactOptional(),
                        entity_type: z.string().nullable().exactOptional(),
                        entity_type_desc: z.string().nullable().exactOptional(),
                        expenditure_amount: z.int32().nullable().exactOptional(),
                        expenditure_date: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .exactOptional(),
                        expenditure_purpose_full: z.string().nullable().exactOptional(),
                        expenditure_type: z.string().nullable().exactOptional(),
                        expenditure_type_full: z.string().nullable().exactOptional(),
                        file_number: z.int32().nullable().exactOptional(),
                        filing_form: z.string().nullable().exactOptional(),
                        image_number: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
                          })
                          .exactOptional(),
                        line_number: z.string().nullable().exactOptional(),
                        link_id: z.int32().nullable().exactOptional(),
                        load_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                        memo_code: z.string().nullable().exactOptional(),
                        memo_code_full: z.string().nullable().exactOptional(),
                        memo_text: z.string().nullable().exactOptional(),
                        original_sub_id: z.int32().nullable().exactOptional(),
                        payee_first_name: z.string().nullable().exactOptional(),
                        payee_last_name: z.string().nullable().exactOptional(),
                        payee_middle_name: z.string().nullable().exactOptional(),
                        payee_name: z.string().nullable().exactOptional(),
                        pdf_url: z.string().exactOptional(),
                        report_type: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
                          })
                          .exactOptional(),
                        report_year: z
                          .int32()
                          .nullable()
                          .meta({
                            description:
                              '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
                          })
                          .exactOptional(),
                        schedule_type: z.string().nullable().exactOptional(),
                        schedule_type_full: z.string().nullable().exactOptional(),
                        sub_id: z.string().exactOptional(),
                        subordinate_committee: CommitteeHistorySchema.exactOptional(),
                        subordinate_committee_id: z.string().nullable().exactOptional(),
                        transaction_id: z.string().nullable().exactOptional(),
                        unlimited_spending_flag: z.string().nullable().exactOptional(),
                        unlimited_spending_flag_full: z.string().nullable().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['party-coordinated expenditures'],
    }),
    validator('param', z.object({ sub_id: z.string() })),
    validator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
