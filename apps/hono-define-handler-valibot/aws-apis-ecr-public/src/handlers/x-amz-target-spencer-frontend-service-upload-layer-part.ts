import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceUploadLayerPartHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceUploadLayerPartHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.UploadLayerPart',
  postXAmzTargetSpencerFrontendServiceUploadLayerPartHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
