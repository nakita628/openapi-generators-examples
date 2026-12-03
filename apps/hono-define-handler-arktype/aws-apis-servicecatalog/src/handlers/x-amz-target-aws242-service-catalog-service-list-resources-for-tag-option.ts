import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListResourcesForTagOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    postXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
