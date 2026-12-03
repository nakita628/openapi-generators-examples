import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns/data_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{campaign_identifier}}'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['7'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/details',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{campaign_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          include_archived: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          'last_edit.time[gt]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
