import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024UpdateAppHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024UpdateAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp',
  postXAmzTargetAWSServerMigrationServiceV20161024UpdateAppHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
