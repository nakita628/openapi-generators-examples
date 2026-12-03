import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateTagOptionFromResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
