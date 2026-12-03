import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreatePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
  postXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
