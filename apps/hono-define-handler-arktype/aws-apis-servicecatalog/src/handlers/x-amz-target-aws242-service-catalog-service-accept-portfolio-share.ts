import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceAcceptPortfolioShareHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
  postXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
