import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteStreamProcessorHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteStreamProcessor',
  postXAmzTargetRekognitionServiceDeleteStreamProcessorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
