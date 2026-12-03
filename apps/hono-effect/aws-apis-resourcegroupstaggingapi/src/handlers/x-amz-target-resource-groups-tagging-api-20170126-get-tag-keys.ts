import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetTagKeysInputSchema } from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126GetTagKeysHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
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
        'x-amz-target': Schema.Literal('ResourceGroupsTaggingAPI_20170126.GetTagKeys'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetTagKeysInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
