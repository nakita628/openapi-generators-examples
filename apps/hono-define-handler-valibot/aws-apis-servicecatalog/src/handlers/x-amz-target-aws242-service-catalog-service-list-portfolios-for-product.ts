import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListPortfoliosForProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
  postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
