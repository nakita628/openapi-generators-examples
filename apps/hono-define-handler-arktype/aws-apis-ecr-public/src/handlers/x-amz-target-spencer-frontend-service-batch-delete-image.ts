import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceBatchDeleteImageHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceBatchDeleteImageHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
  postXAmzTargetSpencerFrontendServiceBatchDeleteImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
