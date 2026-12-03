import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024DisassociateConnectorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
    postXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
