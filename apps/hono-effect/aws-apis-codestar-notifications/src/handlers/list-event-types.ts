import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListEventTypesFilterSchema } from '../components'

export const listEventTypesHandler = new Hono().post(
  '/listEventTypes',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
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
        Filters: Schema.optionalKey(
          Schema.Array(ListEventTypesFilterSchema).annotate({
            description: 'The filters to use to return information by service or resource type.',
          }),
        ),
        NextToken: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[\w\/+=]+$/)).annotate({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
        ),
        MaxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
