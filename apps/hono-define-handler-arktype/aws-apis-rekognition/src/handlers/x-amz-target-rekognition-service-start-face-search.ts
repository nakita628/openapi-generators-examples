import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartFaceSearchHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartFaceSearchHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartFaceSearch',
  postXAmzTargetRekognitionServiceStartFaceSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
