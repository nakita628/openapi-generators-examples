import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamHandler } from '../routes'

export const xAmzTargetAwsMigrationHubDeleteProgressUpdateStreamHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream',
  postXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
