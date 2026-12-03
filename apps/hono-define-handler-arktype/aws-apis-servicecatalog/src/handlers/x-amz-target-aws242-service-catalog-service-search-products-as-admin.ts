import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceSearchProductsAsAdminHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
  postXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
