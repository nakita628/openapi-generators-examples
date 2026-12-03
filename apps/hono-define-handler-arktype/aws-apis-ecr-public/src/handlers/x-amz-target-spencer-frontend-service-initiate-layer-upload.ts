import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceInitiateLayerUploadHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceInitiateLayerUploadHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
  postXAmzTargetSpencerFrontendServiceInitiateLayerUploadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
