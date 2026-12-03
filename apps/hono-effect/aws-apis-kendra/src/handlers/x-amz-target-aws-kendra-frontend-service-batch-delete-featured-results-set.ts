import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BatchDeleteFeaturedResultsSetRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceBatchDeleteFeaturedResultsSetHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet',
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
          'x-amz-target': Schema.Literal('AWSKendraFrontendService.BatchDeleteFeaturedResultsSet'),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteFeaturedResultsSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
