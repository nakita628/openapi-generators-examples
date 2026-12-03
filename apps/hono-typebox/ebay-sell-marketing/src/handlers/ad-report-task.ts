import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateReportTaskSchema } from '../components'

export const adReportTaskHandler = new Hono()
  .get(
    '/ad_report_task',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        report_task_statuses: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ad_report_task', tbValidator('json', CreateReportTaskSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_report_task/:report_task_id',
    tbValidator('param', Type.Object({ report_task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_report_task/:report_task_id',
    tbValidator('param', Type.Object({ report_task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
