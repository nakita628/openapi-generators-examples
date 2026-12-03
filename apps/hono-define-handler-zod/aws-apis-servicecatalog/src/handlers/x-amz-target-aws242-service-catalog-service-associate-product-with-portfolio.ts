import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceAssociateProductWithPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
    postXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
