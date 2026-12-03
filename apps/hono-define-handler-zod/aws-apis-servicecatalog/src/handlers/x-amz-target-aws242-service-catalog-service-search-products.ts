import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceSearchProductsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceSearchProductsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
  postXAmzTargetAWS242ServiceCatalogServiceSearchProductsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
