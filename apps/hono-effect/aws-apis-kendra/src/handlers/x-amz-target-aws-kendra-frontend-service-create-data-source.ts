import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateDataSourceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceCreateDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateDataSource',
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
        'x-amz-target': Schema.Literal('AWSKendraFrontendService.CreateDataSource'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateDataSourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
