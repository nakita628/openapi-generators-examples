import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StartOnDemandAppReplicationRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024StartOnDemandAppReplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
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
            'AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartOnDemandAppReplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
