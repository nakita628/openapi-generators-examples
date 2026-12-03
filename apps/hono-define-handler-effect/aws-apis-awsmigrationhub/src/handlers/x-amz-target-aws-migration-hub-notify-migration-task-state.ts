import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubNotifyMigrationTaskStateHandler } from '../routes'

export const xAmzTargetAwsMigrationHubNotifyMigrationTaskStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
  postXAmzTargetAWSMigrationHubNotifyMigrationTaskStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
