import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OperationsLogPageSchema } from '../components'

export const operationsLogHandler = new Hono().get(
  '/operations-log/',
  describeRoute({
    description:
      '\nThe Operations log contains details of each report loaded into the database. It is primarily\nused as status check to determine when all of the data processes, from initial entry through\nreview are complete.\n',
    responses: {
      default: {
        content: { 'application/json': { schema: resolver(OperationsLogPageSchema) } },
        description: '',
      },
    },
    tags: ['filings'],
  }),
  validator(
    'query',
    z.object({
      max_coverage_end_date: z.iso.date().exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      amendment_indicator: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      max_receipt_date: z.iso.date().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      min_transaction_data_complete_date: z.iso.date().exactOptional(),
      form_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      max_transaction_data_complete_date: z.iso.date().exactOptional(),
      beginning_image_number: z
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
      min_coverage_end_date: z.iso.date().exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default(['-report_year'])
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      min_receipt_date: z.iso.date().exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      candidate_committee_id: z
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
      status_num: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['0', '1'])),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
