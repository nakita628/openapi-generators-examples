import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCopyProductHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCopyProductHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct',
  postXAmzTargetAWS242ServiceCatalogServiceCopyProductHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
