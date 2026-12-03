import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceExecuteProvisionedProductPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
    postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
