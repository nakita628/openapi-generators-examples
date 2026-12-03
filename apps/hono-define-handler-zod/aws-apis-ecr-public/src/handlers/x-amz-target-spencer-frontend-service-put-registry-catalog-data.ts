import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServicePutRegistryCatalogDataHandler } from '../routes'

export const xAmzTargetSpencerFrontendServicePutRegistryCatalogDataHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
  postXAmzTargetSpencerFrontendServicePutRegistryCatalogDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
