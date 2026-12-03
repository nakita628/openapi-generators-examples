import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartSegmentDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartSegmentDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartSegmentDetection',
  postXAmzTargetRekognitionServiceStartSegmentDetectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
