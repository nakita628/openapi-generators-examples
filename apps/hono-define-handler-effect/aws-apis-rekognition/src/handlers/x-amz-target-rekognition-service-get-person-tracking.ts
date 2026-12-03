import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetPersonTrackingHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetPersonTrackingHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetPersonTracking',
  postXAmzTargetRekognitionServiceGetPersonTrackingHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
