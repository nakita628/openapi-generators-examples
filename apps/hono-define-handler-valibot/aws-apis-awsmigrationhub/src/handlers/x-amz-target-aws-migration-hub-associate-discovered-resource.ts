import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubAssociateDiscoveredResourceHandler } from '../routes'

export const xAmzTargetAwsMigrationHubAssociateDiscoveredResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
  postXAmzTargetAWSMigrationHubAssociateDiscoveredResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
