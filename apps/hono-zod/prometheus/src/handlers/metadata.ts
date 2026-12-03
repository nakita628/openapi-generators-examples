import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metadataHandler = new Hono().get(
  '/metadata',
  sValidator(
    'query',
    z.object({
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      limit_per_metric: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      metric: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
