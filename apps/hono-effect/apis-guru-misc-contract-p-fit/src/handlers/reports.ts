import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReportModelFullGenerateSchema, ReportModelPostSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/generate',
    sValidator('json', Schema.toStandardSchemaV1(ReportModelFullGenerateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reports/:report_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reports/:report_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/:report_id/generate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delivery_method: Schema.Literals(['download', 'email']),
          email: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
