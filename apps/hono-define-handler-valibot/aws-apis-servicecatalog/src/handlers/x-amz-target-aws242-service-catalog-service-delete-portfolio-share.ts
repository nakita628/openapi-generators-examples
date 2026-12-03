import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeletePortfolioShareHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
