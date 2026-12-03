import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteReplicationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
