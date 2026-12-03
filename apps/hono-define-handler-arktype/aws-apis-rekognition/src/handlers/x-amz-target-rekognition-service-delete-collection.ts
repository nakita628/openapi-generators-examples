import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteCollectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteCollectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteCollection',
  postXAmzTargetRekognitionServiceDeleteCollectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
