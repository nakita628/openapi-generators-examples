import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024GetConnectorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
  postXAmzTargetAWSServerMigrationServiceV20161024GetConnectorsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
