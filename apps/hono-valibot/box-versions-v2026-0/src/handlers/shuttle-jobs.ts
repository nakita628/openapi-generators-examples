import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs',
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', ShuttleJobCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_jobs/:shuttle_job_id',
    sValidator('param', v.object({ shuttle_job_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_jobs/:shuttle_job_id',
    sValidator('param', v.object({ shuttle_job_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', ShuttleJobUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_jobs/:shuttle_job_id',
    sValidator('param', v.object({ shuttle_job_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/start',
    sValidator('param', v.object({ shuttle_job_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', ShuttleJobStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/stop',
    sValidator('param', v.object({ shuttle_job_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_jobs/:shuttle_job_id/prepare_migration',
    sValidator('param', v.object({ shuttle_job_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
