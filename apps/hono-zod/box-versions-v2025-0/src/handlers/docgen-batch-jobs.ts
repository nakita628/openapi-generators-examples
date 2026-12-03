import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const docgenBatchJobsHandler = new Hono().get(
  '/docgen_batch_jobs/:batch_id',
  sValidator('param', z.object({ batch_id: z.string() })),
  sValidator(
    'query',
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
