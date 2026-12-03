import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateReportTaskSchema } from '../components'

export const adReportTaskHandler = new Hono()
  .get(
    '/ad_report_task',
    sValidator(
      'query',
      v.partial(
        v.object({ limit: v.string(), offset: v.string(), report_task_statuses: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_report_task',
    sValidator(
      'json',
      v.pipe(
        CreateReportTaskSchema,
        v.description('The container for the fields that define the report task.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_report_task/:report_task_id',
    sValidator('param', v.object({ report_task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_report_task/:report_task_id',
    sValidator('param', v.object({ report_task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
