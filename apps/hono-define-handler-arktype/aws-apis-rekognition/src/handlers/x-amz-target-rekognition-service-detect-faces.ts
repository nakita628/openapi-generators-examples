import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDetectFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceDetectFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectFaces',
  postXAmzTargetRekognitionServiceDetectFacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
