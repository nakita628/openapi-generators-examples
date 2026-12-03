import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceTagResourceHandler } from '../routes'

export const xAmzTargetRekognitionServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.TagResource',
  postXAmzTargetRekognitionServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
