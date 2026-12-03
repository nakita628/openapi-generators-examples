import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaDeleteDataCatalogHandler } from '../routes'

export const xAmzTargetAmazonAthenaDeleteDataCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
  postXAmzTargetAmazonAthenaDeleteDataCatalogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
