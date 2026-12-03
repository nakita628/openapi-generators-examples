import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeServiceActionExecutionParametersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
