import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024StartOnDemandAppReplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
