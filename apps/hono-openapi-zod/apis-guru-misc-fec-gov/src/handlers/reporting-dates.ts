import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OffsetInfoSchema, ReportDateSchema } from '../components'

export const reportingDatesHandler = new Hono().get(
  '/reporting-dates/',
  describeRoute({
    description: '\nFEC election dates since 1995.\n',
    responses: {
      default: {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                pagination: OffsetInfoSchema.exactOptional(),
                results: z.array(ReportDateSchema).exactOptional(),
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
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      max_due_date: z.iso.date().exactOptional(),
      min_create_date: z.iso.date().exactOptional(),
      min_due_date: z.iso.date().exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      min_update_date: z.iso.date().exactOptional(),
      max_create_date: z.iso.date().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      sort: z.string().default('-due_date').exactOptional(),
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
