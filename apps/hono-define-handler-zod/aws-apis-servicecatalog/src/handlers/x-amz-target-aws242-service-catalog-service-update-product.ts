import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdateProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdateProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct',
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProductHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
