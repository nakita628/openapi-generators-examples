import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeServiceActionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
  postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
