import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const activityLogsHandler = new Hono()
  .get(
    '/activity_logs',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        'activity_types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billable_metric.created', 'billable_metric.updated']] })
          .exactOptional(),
        'activity_sources[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['api', 'front', 'system'])),
          )
          .meta({ examples: [['api', 'front']] })
          .exactOptional(),
        'user_emails[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['dinesh@piedpiper.example']] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'resource_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({
            examples: [
              ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
            ],
          })
          .exactOptional(),
        'resource_types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['BillableMetric', 'Invoice']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activity_logs/:activity_id',
    sValidator(
      'param',
      z.object({
        activity_id: z.uuid().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
