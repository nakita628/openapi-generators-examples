import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  sValidator(
    'query',
    z.object({
      sourceIndexName: z.string(),
      destinationAppID: z.string(),
      destinationApiKey: z.string(),
      destinationIndexName: z.string(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1000)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
