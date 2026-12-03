import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListProvisionedProductPlansHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    postXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
