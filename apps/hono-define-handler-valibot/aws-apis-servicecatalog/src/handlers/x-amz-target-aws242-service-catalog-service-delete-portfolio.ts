import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeletePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio',
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
