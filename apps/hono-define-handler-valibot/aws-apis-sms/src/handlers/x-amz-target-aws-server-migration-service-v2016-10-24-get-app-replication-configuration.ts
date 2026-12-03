import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetAppReplicationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
