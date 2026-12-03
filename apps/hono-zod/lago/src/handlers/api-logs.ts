import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiLogsHandler = new Hono()
  .get(
    '/api_logs',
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
        'http_methods[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['post', 'put', 'patch', 'delete'])),
          )
          .meta({ examples: [['post', 'put']] })
          .exactOptional(),
        'http_statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.enum(['succeeded', 'failed']),
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(100).max(599),
                ),
              ]),
            ),
          )
          .meta({ examples: [['failed', 'succeeded', 404]] })
          .exactOptional(),
        api_version: z
          .string()
          .meta({ examples: ['v1'] })
          .exactOptional(),
        'request_paths[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] })
          .exactOptional(),
        'clients[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['Lago Ruby v1.26.0']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_logs/:request_id',
    sValidator(
      'param',
      z.object({
        request_id: z.string().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
