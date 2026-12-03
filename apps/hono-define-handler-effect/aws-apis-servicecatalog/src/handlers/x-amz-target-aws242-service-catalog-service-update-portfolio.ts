import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdatePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
