import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubListMigrationTasksHandler } from '../routes'

export const xAmzTargetAwsMigrationHubListMigrationTasksHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ListMigrationTasks',
  postXAmzTargetAWSMigrationHubListMigrationTasksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
