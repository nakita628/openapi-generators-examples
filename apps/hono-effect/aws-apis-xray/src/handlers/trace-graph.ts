import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TraceIdSchema } from '../components'

export const traceGraphHandler = new Hono().post(
  '/TraceGraph',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
  ),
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
        TraceIds: Schema.Array(TraceIdSchema).annotate({
          description: 'Trace IDs of requests for which to generate a service graph.',
        }),
        NextToken: Schema.optionalKey(Schema.String.annotate({ description: 'Pagination token.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
