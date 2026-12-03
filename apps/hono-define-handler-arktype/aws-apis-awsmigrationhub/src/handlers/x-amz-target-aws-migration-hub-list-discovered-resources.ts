import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubListDiscoveredResourcesHandler } from '../routes'

export const xAmzTargetAwsMigrationHubListDiscoveredResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources',
  postXAmzTargetAWSMigrationHubListDiscoveredResourcesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
