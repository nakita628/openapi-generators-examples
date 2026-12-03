import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreatePortfolioShareHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare',
  postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
