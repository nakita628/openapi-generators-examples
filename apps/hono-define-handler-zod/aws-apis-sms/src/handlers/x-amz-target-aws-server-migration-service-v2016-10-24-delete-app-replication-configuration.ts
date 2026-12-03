import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteAppReplicationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
