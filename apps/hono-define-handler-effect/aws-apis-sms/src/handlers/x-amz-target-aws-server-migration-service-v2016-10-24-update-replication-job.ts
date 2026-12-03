import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024UpdateReplicationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    postXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
