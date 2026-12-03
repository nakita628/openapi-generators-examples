import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListOrganizationPortfolioAccessHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    postXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
