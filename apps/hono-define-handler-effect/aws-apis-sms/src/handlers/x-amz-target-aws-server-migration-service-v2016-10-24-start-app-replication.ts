import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024StartAppReplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
    postXAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
