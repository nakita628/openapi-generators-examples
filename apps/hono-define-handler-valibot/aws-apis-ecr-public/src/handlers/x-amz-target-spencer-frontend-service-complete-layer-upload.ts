import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceCompleteLayerUploadHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceCompleteLayerUploadHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
  postXAmzTargetSpencerFrontendServiceCompleteLayerUploadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
