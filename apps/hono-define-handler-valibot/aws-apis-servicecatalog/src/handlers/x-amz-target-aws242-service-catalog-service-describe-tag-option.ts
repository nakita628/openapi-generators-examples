import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
  postXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
