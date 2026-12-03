import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataHandler } from '../routes'

export const xAmzTargetSpencerFrontendServicePutRepositoryCatalogDataHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
  postXAmzTargetSpencerFrontendServicePutRepositoryCatalogDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
