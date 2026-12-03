import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListImportsInputSchema } from '../components'

export const xAmzTargetDynamoDb20120810ListImportsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ListImports',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        PageSize: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.ListImports'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListImportsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
