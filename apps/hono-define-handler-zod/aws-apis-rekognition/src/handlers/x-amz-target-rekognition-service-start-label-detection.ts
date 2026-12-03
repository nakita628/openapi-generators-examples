import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartLabelDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartLabelDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartLabelDetection',
  postXAmzTargetRekognitionServiceStartLabelDetectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
