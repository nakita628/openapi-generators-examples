import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleUpdateRequestSchema,
} from '../components'

export const shuttleJobSchedulesHandler = new Hono()
  .get(
    '/shuttle_job_schedules',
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
  .post(
    '/shuttle_job_schedules',
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleJobScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator('param', z.object({ shuttle_job_schedule_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator('param', z.object({ shuttle_job_schedule_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttleJobScheduleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator('param', z.object({ shuttle_job_schedule_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
