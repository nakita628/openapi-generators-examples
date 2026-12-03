import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateReportTaskSchema } from '../components'

export const adReportTaskHandler = new Hono()
  .get(
    '/ad_report_task',
    sValidator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        report_task_statuses: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_report_task',
    sValidator(
      'json',
      CreateReportTaskSchema.meta({
        description: 'The container for the fields that define the report task.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_report_task/:report_task_id',
    sValidator('param', z.object({ report_task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_report_task/:report_task_id',
    sValidator('param', z.object({ report_task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
