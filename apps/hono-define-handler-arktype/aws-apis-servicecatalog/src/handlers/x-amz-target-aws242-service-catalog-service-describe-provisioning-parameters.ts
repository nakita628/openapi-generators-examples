import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProvisioningParametersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters',
    postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
