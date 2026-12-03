import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubCreateProgressUpdateStreamHandler } from '../routes'

export const xAmzTargetAwsMigrationHubCreateProgressUpdateStreamHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
  postXAmzTargetAWSMigrationHubCreateProgressUpdateStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
