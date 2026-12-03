import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleUpdateRequestSchema,
} from '../components'

export const shuttleJobSchedulesHandler = new Hono()
  .get(
    '/shuttle_job_schedules',
    tbValidator(
      'query',
      Type.Object({
        job_id: Type.String(),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_job_schedules',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', ShuttleJobScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    tbValidator('param', Type.Object({ shuttle_job_schedule_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    tbValidator('param', Type.Object({ shuttle_job_schedule_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', ShuttleJobScheduleUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    tbValidator('param', Type.Object({ shuttle_job_schedule_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
