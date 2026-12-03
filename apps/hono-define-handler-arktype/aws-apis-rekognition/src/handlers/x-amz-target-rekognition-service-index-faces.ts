import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceIndexFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceIndexFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.IndexFaces',
  postXAmzTargetRekognitionServiceIndexFacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
