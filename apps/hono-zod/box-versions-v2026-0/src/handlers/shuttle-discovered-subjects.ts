import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shuttleDiscoveredSubjectsHandler = new Hono().get(
  '/shuttle_discovered_subjects',
  sValidator(
    'query',
    z.object({
      job_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
  (c) => { throw new Error('Not implemented') },
)
