import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ElectionDateSchema, OffsetInfoSchema } from '../components'

export const electionDatesHandler = new Hono().get(
  '/election-dates/',
  describeRoute({
    description: '\nFEC election dates since 1995.\n',
    responses: {
      default: {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                pagination: OffsetInfoSchema.exactOptional(),
                results: z.array(ElectionDateSchema).exactOptional(),
              }),
            ),
          },
        },
        description: '',
      },
    },
    tags: ['dates'],
  }),
  validator(
    'query',
    z.object({
      max_update_date: z.iso.date().exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      max_primary_general_date: z.iso.date().exactOptional(),
      min_update_date: z.iso.date().exactOptional(),
      max_create_date: z.iso.date().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      min_election_date: z.iso.date().exactOptional(),
      election_party: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      election_type_id: z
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
      min_create_date: z.iso.date().exactOptional(),
      min_primary_general_date: z.iso.date().exactOptional(),
      election_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      election_district: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      office_sought: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['H', 'S', 'P'])),
        )
        .exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      max_election_date: z.iso.date().exactOptional(),
      sort: z.string().default('-election_date').exactOptional(),
      election_state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
