import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024CreateReplicationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    postXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
