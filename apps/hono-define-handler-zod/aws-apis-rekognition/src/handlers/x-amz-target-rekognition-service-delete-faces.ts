import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteFaces',
  postXAmzTargetRekognitionServiceDeleteFacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
