import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateBudgetFromResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
