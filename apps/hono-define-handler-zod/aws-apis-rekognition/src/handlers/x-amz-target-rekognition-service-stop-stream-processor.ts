import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStopStreamProcessorHandler } from '../routes'

export const xAmzTargetRekognitionServiceStopStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StopStreamProcessor',
  postXAmzTargetRekognitionServiceStopStreamProcessorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
