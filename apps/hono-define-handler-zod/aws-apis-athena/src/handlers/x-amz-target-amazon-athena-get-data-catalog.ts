import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetDataCatalogHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetDataCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetDataCatalog',
  postXAmzTargetAmazonAthenaGetDataCatalogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
