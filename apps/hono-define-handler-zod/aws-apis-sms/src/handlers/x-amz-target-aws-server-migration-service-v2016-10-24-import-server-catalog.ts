import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024ImportServerCatalogHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
    postXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
