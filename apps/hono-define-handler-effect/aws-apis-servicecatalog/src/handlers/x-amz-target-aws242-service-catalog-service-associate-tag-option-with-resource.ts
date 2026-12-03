import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceAssociateTagOptionWithResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    postXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
