import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreateProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreateProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
  postXAmzTargetAWS242ServiceCatalogServiceCreateProductHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
