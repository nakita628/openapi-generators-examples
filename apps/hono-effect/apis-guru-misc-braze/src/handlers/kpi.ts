import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const kpiHandler = new Hono()
  .get(
    '/kpi/dau/data_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/mau/data_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['7'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-05:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/new_users/data_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/uninstalls/data_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
