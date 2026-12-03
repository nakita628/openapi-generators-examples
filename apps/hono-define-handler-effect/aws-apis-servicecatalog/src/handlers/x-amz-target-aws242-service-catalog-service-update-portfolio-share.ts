import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdatePortfolioShareHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare',
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
