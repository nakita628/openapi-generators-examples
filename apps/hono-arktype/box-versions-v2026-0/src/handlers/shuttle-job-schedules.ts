import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleUpdateRequestSchema,
} from '../components'

export const shuttleJobSchedulesHandler = new Hono()
  .get(
    '/shuttle_job_schedules',
    sValidator(
      'query',
      type({
        job_id: 'string',
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_job_schedules',
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    sValidator('json', ShuttleJobScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator('param', type({ shuttle_job_schedule_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator('param', type({ shuttle_job_schedule_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    sValidator('json', ShuttleJobScheduleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    sValidator('param', type({ shuttle_job_schedule_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
