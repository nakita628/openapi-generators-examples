import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ffprobeHandler = new Hono()
  .get(
    '/ffprobe',
    sValidator(
      'query',
      z.object({
        paths: z.string().default('').exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ffprobe/snapshot',
    sValidator(
      'query',
      z.object({
        url: z.string().default('').exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
