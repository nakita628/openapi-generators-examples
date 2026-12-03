import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisionedProductPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
    postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
