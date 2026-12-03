import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartFaceDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartFaceDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartFaceDetection',
  postXAmzTargetRekognitionServiceStartFaceDetectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
