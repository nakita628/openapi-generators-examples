import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NotifyMigrationTaskStateRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubNotifyMigrationTaskStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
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
        'x-amz-target': Schema.Literal('AWSMigrationHub.NotifyMigrationTaskState'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(NotifyMigrationTaskStateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
