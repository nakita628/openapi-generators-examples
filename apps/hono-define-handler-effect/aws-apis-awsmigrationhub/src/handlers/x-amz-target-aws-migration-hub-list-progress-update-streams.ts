import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubListProgressUpdateStreamsHandler } from '../routes'

export const xAmzTargetAwsMigrationHubListProgressUpdateStreamsHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
  postXAmzTargetAWSMigrationHubListProgressUpdateStreamsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
