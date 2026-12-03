import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetTagValuesInputSchema } from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126GetTagValuesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ PaginationToken: Schema.optionalKey(Schema.String) }),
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
        'x-amz-target': Schema.Literal('ResourceGroupsTaggingAPI_20170126.GetTagValues'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetTagValuesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
