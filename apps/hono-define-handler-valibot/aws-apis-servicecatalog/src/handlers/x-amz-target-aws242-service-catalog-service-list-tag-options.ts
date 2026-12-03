import { Hono } from 'hono'
import { postXAmzTargetAWS242ServiceCatalogServiceListTagOptionsHandler } from '../routes'

export const xAmzTargetAws242ServiceCatalogServiceListTagOptionsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
  postXAmzTargetAWS242ServiceCatalogServiceListTagOptionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
