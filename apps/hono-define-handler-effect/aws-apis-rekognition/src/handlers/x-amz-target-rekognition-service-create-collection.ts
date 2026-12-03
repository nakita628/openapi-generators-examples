import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCreateCollectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceCreateCollectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateCollection',
  postXAmzTargetRekognitionServiceCreateCollectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
