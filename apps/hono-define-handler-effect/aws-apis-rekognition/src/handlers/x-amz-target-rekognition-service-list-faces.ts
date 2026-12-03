import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceListFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListFaces',
  postXAmzTargetRekognitionServiceListFacesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
