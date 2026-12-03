import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024StopAppReplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
    postXAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
