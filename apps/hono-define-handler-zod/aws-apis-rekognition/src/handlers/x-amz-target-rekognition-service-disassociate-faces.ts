import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDisassociateFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceDisassociateFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DisassociateFaces',
  postXAmzTargetRekognitionServiceDisassociateFacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
