import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubDescribeMigrationTaskHandler } from '../routes'

export const xAmzTargetAwsMigrationHubDescribeMigrationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask',
  postXAmzTargetAWSMigrationHubDescribeMigrationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
