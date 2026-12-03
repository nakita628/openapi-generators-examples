import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GenerateChangeSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
