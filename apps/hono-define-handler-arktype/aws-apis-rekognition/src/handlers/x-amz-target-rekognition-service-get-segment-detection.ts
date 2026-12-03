import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetSegmentDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetSegmentDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetSegmentDetection',
  postXAmzTargetRekognitionServiceGetSegmentDetectionHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
