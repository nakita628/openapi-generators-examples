import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubDescribeApplicationStateHandler } from '../routes'

export const xAmzTargetAwsMigrationHubDescribeApplicationStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.DescribeApplicationState',
  postXAmzTargetAWSMigrationHubDescribeApplicationStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
