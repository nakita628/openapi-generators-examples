import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IntercomVersionSchema } from '../components'

export const downloadHandler = new Hono()
  .get(
    '/download/reporting_data/:job_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'intercom-version': Schema.optionalKey(IntercomVersionSchema),
          accept: Schema.Literal('application/octet-stream').annotate({
            jsonSchemaExamples: ['application/octet-stream'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/download/content/data/:job_identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
