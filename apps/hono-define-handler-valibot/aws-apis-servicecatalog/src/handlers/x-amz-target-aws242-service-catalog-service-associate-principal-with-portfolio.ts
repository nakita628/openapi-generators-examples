import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceAssociatePrincipalWithPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio',
    postXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
