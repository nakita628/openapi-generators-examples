import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const segmentsHandler = new Hono()
  .get(
    '/segments/data_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-27T23:59:59-5:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/details',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
