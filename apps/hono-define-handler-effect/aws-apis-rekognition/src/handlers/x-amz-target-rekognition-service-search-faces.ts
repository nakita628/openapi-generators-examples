import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceSearchFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceSearchFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.SearchFaces',
  postXAmzTargetRekognitionServiceSearchFacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
