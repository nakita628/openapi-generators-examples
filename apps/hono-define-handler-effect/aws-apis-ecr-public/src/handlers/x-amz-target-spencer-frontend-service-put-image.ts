import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServicePutImageHandler } from '../routes'

export const xAmzTargetSpencerFrontendServicePutImageHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.PutImage',
  postXAmzTargetSpencerFrontendServicePutImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
