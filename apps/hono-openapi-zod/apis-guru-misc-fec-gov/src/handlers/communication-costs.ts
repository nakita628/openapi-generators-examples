import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CCTotalsByCandidatePageSchema,
  CommunicationCostByCandidatePageSchema,
  CommunicationCostPageSchema,
} from '../components'

export const communicationCostsHandler = new Hono()
  .get(
    '/communication_costs/',
    describeRoute({
      description:
        '\n52 U.S.C. 30118 allows "communications by a corporation to its stockholders and executive or administrative personnel and their families or by a labor organization to its members and their families on any subject," including the express advocacy of the election or defeat of any Federal candidate.  The costs of such communications must be reported to the Federal Election Commission under certain circumstances.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CommunicationCostPageSchema) } },
          description: '',
        },
      },
      tags: ['communication cost'],
    }),
    validator(
      'query',
      z.object({
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        support_oppose_indicator: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['S', 'O'])),
          )
          .exactOptional(),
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
        sort: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication_costs/aggregates/',
    describeRoute({
      description: 'Communication cost aggregated by candidate ID and committee ID.',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(CommunicationCostByCandidatePageSchema) },
          },
          description: '',
        },
      },
      tags: ['communication cost'],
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
        support_oppose_indicator: z.enum(['S', 'O']).exactOptional(),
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
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication_costs/by_candidate/',
    describeRoute({
      description: 'Communication cost aggregated by candidate ID and committee ID.',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(CommunicationCostByCandidatePageSchema) },
          },
          description: '',
        },
      },
      tags: ['communication cost'],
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
    '/communication_costs/totals/by_candidate/',
    describeRoute({
      description:
        '\nTotal communications costs aggregated across committees on supported or opposed candidates by cycle or candidate election year.\n',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(CCTotalsByCandidatePageSchema) } },
          description: '',
        },
      },
      tags: ['communication cost'],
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
