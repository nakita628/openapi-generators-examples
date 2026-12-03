import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const feedHandler = new Hono()
  .get(
    '/feed/data_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{card_identifier}}'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/details',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{card_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          include_archived: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
