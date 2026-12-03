import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceGetRegistryCatalogDataHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
  postXAmzTargetSpencerFrontendServiceGetRegistryCatalogDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
