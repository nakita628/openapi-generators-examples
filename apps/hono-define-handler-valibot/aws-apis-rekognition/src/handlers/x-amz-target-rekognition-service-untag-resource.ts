import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceUntagResourceHandler } from '../routes'

export const xAmzTargetRekognitionServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.UntagResource',
  postXAmzTargetRekognitionServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
