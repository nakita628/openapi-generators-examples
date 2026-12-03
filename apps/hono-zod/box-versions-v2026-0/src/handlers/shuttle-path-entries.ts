import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shuttlePathEntriesHandler = new Hono().get(
  '/shuttle_path_entries',
  sValidator(
    'query',
    z.object({
      job_id: z.string(),
      side: z.enum(['source', 'target']),
      path: z.string().min(1).exactOptional(),
      path_id: z.string().exactOptional(),
      account_email: z.string().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
  (c) => { throw new Error('Not implemented') },
)
