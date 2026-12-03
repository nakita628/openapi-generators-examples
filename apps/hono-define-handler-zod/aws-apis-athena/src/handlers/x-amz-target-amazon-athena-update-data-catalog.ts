import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUpdateDataCatalogHandler } from '../routes'

export const xAmzTargetAmazonAthenaUpdateDataCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
  postXAmzTargetAmazonAthenaUpdateDataCatalogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
