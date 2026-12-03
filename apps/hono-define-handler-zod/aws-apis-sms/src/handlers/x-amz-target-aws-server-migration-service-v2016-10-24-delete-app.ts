import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
