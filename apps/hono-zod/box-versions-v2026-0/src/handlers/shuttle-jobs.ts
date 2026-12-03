import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ShuttleJobCreateRequestSchema,
  ShuttleJobStartRequestSchema,
  ShuttleJobUpdateRequestSchema,
} from '../components'

export const shuttleJobsHandler = new Hono()
  .get(
    '/shuttle_jobs',
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs',
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleJobCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_jobs/:shuttle_job_id',
    sValidator('param', z.object({ shuttle_job_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_jobs/:shuttle_job_id',
    sValidator('param', z.object({ shuttle_job_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleJobUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_jobs/:shuttle_job_id',
    sValidator('param', z.object({ shuttle_job_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/start',
    sValidator('param', z.object({ shuttle_job_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleJobStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/stop',
    sValidator('param', z.object({ shuttle_job_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/prepare_migration',
    sValidator('param', z.object({ shuttle_job_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
