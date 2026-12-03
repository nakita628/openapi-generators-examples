import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotifyMigrationTaskStateRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubNotifyMigrationTaskStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSMigrationHub.NotifyMigrationTaskState'",
    }),
  ),
  sValidator('json', NotifyMigrationTaskStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
