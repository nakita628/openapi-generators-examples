import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetReplicationJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
