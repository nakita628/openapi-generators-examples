import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeleteProvisionedProductPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
    postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
