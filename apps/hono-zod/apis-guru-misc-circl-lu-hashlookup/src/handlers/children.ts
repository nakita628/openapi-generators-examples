import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const childrenHandler = new Hono().get(
  '/children/:sha1/:count/:cursor',
  sValidator(
    'param',
    z.object({
      sha1: z.string(),
      count: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cursor: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
