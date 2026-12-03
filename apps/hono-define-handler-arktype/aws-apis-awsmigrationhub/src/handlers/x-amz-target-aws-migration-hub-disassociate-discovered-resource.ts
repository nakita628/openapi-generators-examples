import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceHandler } from '../routes'

export const xAmzTargetAwsMigrationHubDisassociateDiscoveredResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
  postXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
