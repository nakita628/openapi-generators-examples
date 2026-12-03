import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const calendarDatesHandler = new Hono()
  .get(
    '/calendar-dates/',
    sValidator(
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
        min_start_date: z.iso.date().exactOptional(),
        calendar_category_id: z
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
        api_key: z.string().default('DEMO_KEY'),
        min_end_date: z.iso.date().exactOptional(),
        event_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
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
        description: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('-start_date').exactOptional(),
        max_end_date: z.iso.date().exactOptional(),
        summary: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_start_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendar-dates/export/',
    sValidator(
      'query',
      z.object({
        renderer: z.enum(['ics', 'csv']).default('ics').exactOptional(),
        sort_nulls_last: z.stringbool().default(false).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        min_start_date: z.iso.date().exactOptional(),
        calendar_category_id: z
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
        api_key: z.string().default('DEMO_KEY'),
        min_end_date: z.iso.date().exactOptional(),
        event_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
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
        description: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z.string().default('-start_date').exactOptional(),
        max_end_date: z.iso.date().exactOptional(),
        summary: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        max_start_date: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
