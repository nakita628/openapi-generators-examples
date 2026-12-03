import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateUserScheduleRequestSchema, UpdateUserScheduleRequestSchema } from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    sValidator(
      'query',
      v.object({
        feed_type: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schedule',
    sValidator(
      'json',
      v.pipe(
        CreateUserScheduleRequestSchema,
        v.description(
          'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id',
    sValidator('param', v.object({ schedule_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/schedule/:schedule_id',
    sValidator('param', v.object({ schedule_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateUserScheduleRequestSchema,
        v.description(
          'In the request payload: <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule_id',
    sValidator('param', v.object({ schedule_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id/download_result_file',
    sValidator('param', v.object({ schedule_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
