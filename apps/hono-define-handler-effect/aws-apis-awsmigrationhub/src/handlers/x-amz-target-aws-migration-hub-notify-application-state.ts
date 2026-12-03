import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubNotifyApplicationStateHandler } from '../routes'

export const xAmzTargetAwsMigrationHubNotifyApplicationStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
  postXAmzTargetAWSMigrationHubNotifyApplicationStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
