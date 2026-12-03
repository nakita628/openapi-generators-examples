import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const timePeriodsHandler = new Hono()
  .get(
    '/time_periods/:time_period_gid',
    sValidator('param', z.object({ time_period_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'display_name',
                'end_on',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'period',
                'start_on',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_periods',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        start_on: z.iso.date().exactOptional(),
        end_on: z.iso.date().exactOptional(),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'display_name',
                'end_on',
                'offset',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'path',
                'period',
                'start_on',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
