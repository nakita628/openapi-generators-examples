import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const snapshotsHandler = new Hono().get(
  '/snapshots',
  sValidator(
    'query',
    z.object({
      sandboxID: z
        .string()
        .meta({ description: 'Filter snapshots by source sandbox ID' })
        .exactOptional(),
      name: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
