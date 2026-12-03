import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateProductFromPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
