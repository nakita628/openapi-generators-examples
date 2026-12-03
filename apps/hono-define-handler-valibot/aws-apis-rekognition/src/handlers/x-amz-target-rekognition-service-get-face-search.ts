import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetFaceSearchHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetFaceSearchHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetFaceSearch',
  postXAmzTargetRekognitionServiceGetFaceSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
