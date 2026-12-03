import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartStreamProcessorHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartStreamProcessor',
  postXAmzTargetRekognitionServiceStartStreamProcessorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
