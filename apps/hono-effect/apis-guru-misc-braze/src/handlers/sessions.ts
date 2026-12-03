import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
        unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
        ending_at: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
        ),
        app_id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
        ),
        segment_id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
