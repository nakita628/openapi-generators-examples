import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetTextDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetTextDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetTextDetection',
  postXAmzTargetRekognitionServiceGetTextDetectionHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
