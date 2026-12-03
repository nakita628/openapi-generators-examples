import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCompareFacesHandler } from '../routes'

export const xAmzTargetRekognitionServiceCompareFacesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CompareFaces',
  postXAmzTargetRekognitionServiceCompareFacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
