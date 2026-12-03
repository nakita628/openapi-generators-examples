import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PresidentialByCandidatePageSchema,
  PresidentialBySizePageSchema,
  PresidentialByStatePageSchema,
  PresidentialCoveragePageSchema,
  PresidentialSummaryPageSchema,
} from '../components'

export const presidentialHandler = new Hono()
  .get(
    '/presidential/contributions/by_candidate/',
    describeRoute({
      description:
        "\nNet receipts per candidate.\n\nFilter with `contributor_state='US'` for national totals\n",
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(PresidentialByCandidatePageSchema) } },
          description: '',
        },
      },
      tags: ['presidential'],
    }),
    validator(
      'query',
      z.object({
        contributor_state: z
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
        sort_hide_null: z.stringbool().default(false).exactOptional(),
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().default('-net_receipts').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presidential/contributions/by_size/',
    describeRoute({
      description:
        '\nContribution receipts by size per candidate.\n\nFilter by candidate_id, election_year and/or size\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(PresidentialBySizePageSchema) } },
          description: '',
        },
      },
      tags: ['presidential'],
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
        sort_hide_null: z.stringbool().default(false).exactOptional(),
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
        sort: z.string().default('size').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presidential/contributions/by_state/',
    describeRoute({
      description:
        '\nContribution receipts by state per candidate.\n\nFilter by candidate_id and/or election_year\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(PresidentialByStatePageSchema) } },
          description: '',
        },
      },
      tags: ['presidential'],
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
        sort_hide_null: z.stringbool().default(false).exactOptional(),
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().default('-contribution_receipt_amount').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presidential/coverage_end_date/',
    describeRoute({
      description:
        '\nCoverage end date per candidate.\n\nFilter by candidate_id and/or election_year\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(PresidentialCoveragePageSchema) } },
          description: '',
        },
      },
      tags: ['presidential'],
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
        sort_hide_null: z.stringbool().default(false).exactOptional(),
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().default('candidate_id').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presidential/financial_summary/',
    describeRoute({
      description:
        '\nFinancial summary per candidate.\n\nFilter by candidate_id and/or election_year\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(PresidentialSummaryPageSchema) } },
          description: '',
        },
      },
      tags: ['presidential'],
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
        sort_hide_null: z.stringbool().default(false).exactOptional(),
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort: z.string().default('-net_receipts').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
