import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateReportTaskSchema } from '../components'

export const adReportTaskHandler = new Hono()
  .get(
    '/ad_report_task',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          report_task_statuses: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_report_task',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateReportTaskSchema.annotate({
          description: 'The container for the fields that define the report task.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_report_task/:report_task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ report_task_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_report_task/:report_task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ report_task_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
