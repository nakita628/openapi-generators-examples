import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceSearchUsersHandler } from '../routes'

export const xAmzTargetRekognitionServiceSearchUsersHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.SearchUsers',
  postXAmzTargetRekognitionServiceSearchUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
