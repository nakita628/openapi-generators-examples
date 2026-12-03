import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetFaceDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetFaceDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetFaceDetection',
  postXAmzTargetRekognitionServiceGetFaceDetectionHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
