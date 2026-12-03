import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
