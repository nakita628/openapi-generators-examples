import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateUserScheduleRequestSchema, UpdateUserScheduleRequestSchema } from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    sValidator('query', type({ feed_type: 'string', 'limit?': 'string', 'offset?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schedule',
    sValidator(
      'json',
      CreateUserScheduleRequestSchema.describe(
        'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/schedule/:schedule_id', sValidator('param', type({ schedule_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/schedule/:schedule_id',
    sValidator('param', type({ schedule_id: 'string' })),
    sValidator(
      'json',
      UpdateUserScheduleRequestSchema.describe(
        'In the request payload: <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/schedule/:schedule_id', sValidator('param', type({ schedule_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/schedule/:schedule_id/download_result_file',
    sValidator('param', type({ schedule_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
