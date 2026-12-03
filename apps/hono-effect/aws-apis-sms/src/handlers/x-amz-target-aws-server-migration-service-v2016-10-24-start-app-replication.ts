import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StartAppReplicationRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024StartAppReplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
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
            'AWSServerMigrationService_V2016_10_24.StartAppReplication',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartAppReplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
