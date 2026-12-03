import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024LaunchAppHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024LaunchAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
  postXAmzTargetAWSServerMigrationServiceV20161024LaunchAppHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
