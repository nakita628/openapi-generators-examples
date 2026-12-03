import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubListApplicationStatesHandler } from '../routes'

export const xAmzTargetAwsMigrationHubListApplicationStatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ListApplicationStates',
  postXAmzTargetAWSMigrationHubListApplicationStatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
