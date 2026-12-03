import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotifyApplicationStateRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubNotifyApplicationStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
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
      'x-amz-target': "'AWSMigrationHub.NotifyApplicationState'",
    }),
  ),
  sValidator('json', NotifyApplicationStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
