import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sendsHandler = new Hono().get(
  '/sends/data_series',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        campaign_id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{campaign_identifier}}'] }),
        ),
        send_id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{send_identifier}}'] }),
        ),
        length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30'] })),
        ending_at: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2014-12-10T23:59:59-05:00'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
