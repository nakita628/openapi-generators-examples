import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceSearchFacesByImageHandler } from '../routes'

export const xAmzTargetRekognitionServiceSearchFacesByImageHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.SearchFacesByImage',
  postXAmzTargetRekognitionServiceSearchFacesByImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
