import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListPortfolioAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
