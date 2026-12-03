import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDescribeProductAsAdminHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin',
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
