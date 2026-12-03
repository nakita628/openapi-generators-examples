import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ECTotalsByCandidatePageSchema,
  ElectioneeringByCandidatePageSchema,
  ElectioneeringPageSchema,
} from '../components'

export const electioneeringHandler = new Hono()
  .get(
    '/electioneering/',
    describeRoute({
      description:
        '\nAn electioneering communication is any broadcast, cable or satellite communication that fulfills each of the following conditions:\n\n_The communication refers to a clearly identified federal candidate._\n\n_The communication is publicly distributed by a television station, radio station, cable television system or satellite system for a fee._\n\n_The communication is distributed within 60 days prior to a general election or 30 days prior to a primary election to federal office._\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ElectioneeringPageSchema) } },
          description: '',
        },
      },
      tags: ['electioneering'],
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
        max_amount: z.string().exactOptional(),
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
        committee_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_amount: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        sort_null_only: z.stringbool().default(false).exactOptional(),
        description: z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
        last_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/electioneering/aggregates/',
    describeRoute({
      description: 'Electioneering communications costs aggregates',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(ElectioneeringByCandidatePageSchema) },
          },
          description: '',
        },
      },
      tags: ['electioneering'],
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
    '/electioneering/by_candidate/',
    describeRoute({
      description: 'Electioneering costs aggregated by candidate',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(ElectioneeringByCandidatePageSchema) },
          },
          description: '',
        },
      },
      tags: ['electioneering'],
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
        sort_hide_null: z.stringbool().default(false).exactOptional(),
        election_full: z.stringbool().default(true).exactOptional(),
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
    '/electioneering/totals/by_candidate/',
    describeRoute({
      description:
        '\nTotal electioneering communications spent on candidates by cycle\nor candidate election year\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(ECTotalsByCandidatePageSchema) } },
          description: '',
        },
      },
      tags: ['electioneering'],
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
