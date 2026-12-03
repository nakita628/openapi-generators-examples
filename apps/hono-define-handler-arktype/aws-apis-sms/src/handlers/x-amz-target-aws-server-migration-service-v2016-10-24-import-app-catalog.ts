import { Hono } from 'hono'
import { postXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogHandler } from '../routes'

export const xAmzTargetAwsServerMigrationServiceV20161024ImportAppCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
  postXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
