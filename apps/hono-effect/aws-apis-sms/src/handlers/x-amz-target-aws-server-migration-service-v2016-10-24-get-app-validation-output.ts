import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetAppValidationOutputRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024GetAppValidationOutputHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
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
          'x-amz-target': Schema.Literal(
            'AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetAppValidationOutputRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
