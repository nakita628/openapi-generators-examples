import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCreateDataCatalogHandler } from '../routes'

export const xAmzTargetAmazonAthenaCreateDataCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreateDataCatalog',
  postXAmzTargetAmazonAthenaCreateDataCatalogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
