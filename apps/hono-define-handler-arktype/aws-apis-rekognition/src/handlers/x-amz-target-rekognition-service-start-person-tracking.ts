import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartPersonTrackingHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartPersonTrackingHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartPersonTracking',
  postXAmzTargetRekognitionServiceStartPersonTrackingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
