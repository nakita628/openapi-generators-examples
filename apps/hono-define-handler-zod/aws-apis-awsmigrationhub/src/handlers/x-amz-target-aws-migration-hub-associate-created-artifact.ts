import { Hono } from 'hono'
import { postXAmzTargetAWSMigrationHubAssociateCreatedArtifactHandler } from '../routes'

export const xAmzTargetAwsMigrationHubAssociateCreatedArtifactHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
  postXAmzTargetAWSMigrationHubAssociateCreatedArtifactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
