import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024ListAppsHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024ListAppsHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
  postXAmzTargetAWSServerMigrationServiceV20161024ListAppsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
