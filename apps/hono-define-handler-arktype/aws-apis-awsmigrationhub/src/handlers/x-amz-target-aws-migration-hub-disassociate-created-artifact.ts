import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubDisassociateCreatedArtifactHandler } from '../routes'

export const xAmzTargetAwsMigrationHubDisassociateCreatedArtifactHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact',
  postXAmzTargetAWSMigrationHubDisassociateCreatedArtifactHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
