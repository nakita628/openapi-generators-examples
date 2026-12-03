import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListStackInstancesForProvisionedProductHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
