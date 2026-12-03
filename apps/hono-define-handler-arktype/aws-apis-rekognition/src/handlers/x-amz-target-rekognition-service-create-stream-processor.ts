import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCreateStreamProcessorHandler } from '../routes'

export const xAmzTargetRekognitionServiceCreateStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateStreamProcessor',
  postXAmzTargetRekognitionServiceCreateStreamProcessorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
