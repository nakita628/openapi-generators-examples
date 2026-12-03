import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceDeleteTagOptionHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
  postXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
