import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteServerCatalogHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
