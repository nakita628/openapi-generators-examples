import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDisassociatePrincipalFromPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
    postXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
