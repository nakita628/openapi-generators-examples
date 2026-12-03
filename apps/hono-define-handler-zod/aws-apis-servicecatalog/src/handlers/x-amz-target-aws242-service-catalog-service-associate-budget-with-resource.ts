import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceAssociateBudgetWithResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    postXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
