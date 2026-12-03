import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubListCreatedArtifactsHandler } from '../routes'

export const xAmzTargetAwsMigrationHubListCreatedArtifactsHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts',
  postXAmzTargetAWSMigrationHubListCreatedArtifactsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
