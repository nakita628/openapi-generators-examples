import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceSearchUsersByImageHandler } from '../routes'

export const xAmzTargetRekognitionServiceSearchUsersByImageHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.SearchUsersByImage',
  postXAmzTargetRekognitionServiceSearchUsersByImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
