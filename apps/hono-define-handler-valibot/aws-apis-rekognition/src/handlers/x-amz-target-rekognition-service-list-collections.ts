import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListCollectionsHandler } from '../routes'

export const xAmzTargetRekognitionServiceListCollectionsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListCollections',
  postXAmzTargetRekognitionServiceListCollectionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
