import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateReportTaskSchema } from '../components'

export const adReportTaskHandler = new Hono()
  .get(
    '/ad_report_task',
    sValidator(
      'query',
      type({ 'limit?': 'string', 'offset?': 'string', 'report_task_statuses?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_report_task',
    sValidator(
      'json',
      CreateReportTaskSchema.describe('The container for the fields that define the report task.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_report_task/:report_task_id',
    sValidator('param', type({ report_task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_report_task/:report_task_id',
    sValidator('param', type({ report_task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
