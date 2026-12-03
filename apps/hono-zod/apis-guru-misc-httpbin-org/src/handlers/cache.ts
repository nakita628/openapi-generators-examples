import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cacheHandler = new Hono()
  .get(
    '/cache',
    sValidator(
      'header',
      z.object({
        'if-modified-since': z.string().exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cache/:value',
    sValidator(
      'param',
      z.object({
        value: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
