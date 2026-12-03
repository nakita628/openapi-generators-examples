import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024PutAppReplicationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
