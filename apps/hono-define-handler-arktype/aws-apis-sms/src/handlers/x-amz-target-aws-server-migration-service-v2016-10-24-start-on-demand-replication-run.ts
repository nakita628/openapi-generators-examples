import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024StartOnDemandReplicationRunHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
