import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CommitteePageSchema } from '../components'

export const committeesHandler = new Hono().get(
  '/committees/',
  describeRoute({
    description:
      '\nFetch basic information about committees and filers. Use parameters to filter for\nparticular characteristics.\n\n',
    responses: {
      default: {
        content: { 'application/json': { schema: resolver(CommitteePageSchema) } },
        description: '',
      },
    },
    tags: ['committee'],
  }),
  validator(
    'query',
    z.object({
      designation: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
        )
        .exactOptional(),
      max_first_f1_date: z.iso.date().exactOptional(),
      min_first_f1_date: z.iso.date().exactOptional(),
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
      state: z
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
      q: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      min_last_f1_date: z.iso.date().exactOptional(),
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
      min_first_file_date: z.iso.date().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      sort: z.string().default('name').exactOptional(),
      committee_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      max_last_f1_date: z.iso.date().exactOptional(),
      treasurer_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      organization_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
        )
        .exactOptional(),
      max_first_file_date: z.iso.date().exactOptional(),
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
