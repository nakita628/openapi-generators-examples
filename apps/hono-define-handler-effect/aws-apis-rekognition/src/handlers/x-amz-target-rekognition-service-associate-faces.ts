import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceAssociateFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceAssociateFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.AssociateFaces',
  postXAmzTargetRekognitionServiceAssociateFacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
