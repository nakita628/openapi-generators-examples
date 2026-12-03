import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListPrincipalsForPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    postXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
