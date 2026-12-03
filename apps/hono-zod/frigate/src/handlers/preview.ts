import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const previewHandler = new Hono()
  .get(
    '/preview/:camera_name/start/:start_ts/end/:end_ts',
    sValidator(
      'param',
      z.object({
        camera_name: z.string(),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:year_month/:day/:hour/:camera_name/:tz_name',
    sValidator(
      'param',
      z.object({
        year_month: z.string(),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hour: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        camera_name: z.string(),
        tz_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:camera_name/start/:start_ts/end/:end_ts/frames',
    sValidator(
      'param',
      z.object({
        camera_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
        start_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        end_ts: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:file_name/thumbnail.webp',
    sValidator('param', z.object({ file_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:file_name/thumbnail.jpg',
    sValidator('param', z.object({ file_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
