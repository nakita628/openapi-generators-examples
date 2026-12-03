import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
  postXAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
