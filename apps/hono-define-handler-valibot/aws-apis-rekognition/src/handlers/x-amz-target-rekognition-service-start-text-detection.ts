import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartTextDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartTextDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartTextDetection',
  postXAmzTargetRekognitionServiceStartTextDetectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
