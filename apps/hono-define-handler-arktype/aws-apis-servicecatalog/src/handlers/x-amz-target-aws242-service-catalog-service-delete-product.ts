import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeleteProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeleteProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProductHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
