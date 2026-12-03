import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceCreateTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
  postXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
