import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceUpdateTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
  postXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
