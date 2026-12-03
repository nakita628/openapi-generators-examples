import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubPutResourceAttributesHandler } from '../routes'

export const xAmzTargetAwsMigrationHubPutResourceAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.PutResourceAttributes',
  postXAmzTargetAWSMigrationHubPutResourceAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
