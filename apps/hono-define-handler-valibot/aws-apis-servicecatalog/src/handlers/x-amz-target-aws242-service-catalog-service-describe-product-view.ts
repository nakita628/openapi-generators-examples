import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProductViewHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
