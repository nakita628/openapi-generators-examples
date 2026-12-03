import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LocateSchema } from '../components'

export const locateHandler = new Hono().post(
  '/locate',
  sValidator(
    'query',
    z.object({
      confidence: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(50).max(99),
        )
        .default(68)
        .exactOptional(),
      fallback: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['any', 'area', 'singleWifi'])),
        )
        .exactOptional(),
      desired: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('altitude')),
        )
        .exactOptional(),
      required: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('altitude')),
        )
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'content-encoding': z.literal('gzip').exactOptional(),
      'x-request-id': z.string().exactOptional(),
    }),
  ),
  sValidator('json', LocateSchema),
  (c) => { throw new Error('Not implemented') },
)
