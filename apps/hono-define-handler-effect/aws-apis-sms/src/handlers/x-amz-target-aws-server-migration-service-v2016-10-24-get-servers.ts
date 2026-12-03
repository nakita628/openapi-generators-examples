import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetServersHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetServersHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
  postXAmzTargetAWSServerMigrationServiceV20161024GetServersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
