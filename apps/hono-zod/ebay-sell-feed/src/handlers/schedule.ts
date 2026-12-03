import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateUserScheduleRequestSchema, UpdateUserScheduleRequestSchema } from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    sValidator(
      'query',
      z.object({
        feed_type: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schedule',
    sValidator(
      'json',
      CreateUserScheduleRequestSchema.meta({
        description:
          'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id',
    sValidator('param', z.object({ schedule_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/schedule/:schedule_id',
    sValidator('param', z.object({ schedule_id: z.string() })),
    sValidator(
      'json',
      UpdateUserScheduleRequestSchema.meta({
        description:
          'In the request payload: <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule_id',
    sValidator('param', z.object({ schedule_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id/download_result_file',
    sValidator('param', z.object({ schedule_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
