import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceUpdateStreamProcessorHandler } from '../routes'

export const xAmzTargetRekognitionServiceUpdateStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.UpdateStreamProcessor',
  postXAmzTargetRekognitionServiceUpdateStreamProcessorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
