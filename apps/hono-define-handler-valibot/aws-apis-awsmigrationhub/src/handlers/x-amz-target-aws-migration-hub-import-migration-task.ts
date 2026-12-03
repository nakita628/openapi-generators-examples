import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubImportMigrationTaskHandler } from '../routes'

export const xAmzTargetAwsMigrationHubImportMigrationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ImportMigrationTask',
  postXAmzTargetAWSMigrationHubImportMigrationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
