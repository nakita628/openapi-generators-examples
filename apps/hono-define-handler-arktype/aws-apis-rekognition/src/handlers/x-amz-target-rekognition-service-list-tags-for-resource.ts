import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetRekognitionServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListTagsForResource',
  postXAmzTargetRekognitionServiceListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
