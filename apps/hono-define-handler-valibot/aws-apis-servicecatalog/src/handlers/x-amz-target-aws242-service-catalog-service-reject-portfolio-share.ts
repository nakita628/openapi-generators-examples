import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceRejectPortfolioShareHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
  postXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
