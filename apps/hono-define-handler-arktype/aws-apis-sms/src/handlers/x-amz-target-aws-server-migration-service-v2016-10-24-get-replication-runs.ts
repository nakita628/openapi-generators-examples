import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetReplicationRunsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
