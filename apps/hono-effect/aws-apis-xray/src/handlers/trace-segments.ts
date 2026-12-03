import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TraceSegmentDocumentSchema } from '../components'

export const traceSegmentsHandler = new Hono().post(
  '/TraceSegments',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        TraceSegmentDocuments: Schema.Array(TraceSegmentDocumentSchema).annotate({
          description:
            'A string containing a JSON document defining one or more segments or subsegments.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
