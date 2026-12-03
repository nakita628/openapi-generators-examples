import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetAppHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetAppHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp',
  postXAmzTargetAWSServerMigrationServiceV20161024GetAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
