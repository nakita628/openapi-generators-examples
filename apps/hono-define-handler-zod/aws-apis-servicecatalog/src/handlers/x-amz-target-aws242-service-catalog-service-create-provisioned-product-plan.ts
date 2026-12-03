import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreateProvisionedProductPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
    postXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
