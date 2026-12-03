import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListUsersHandler } from '../routes'

export const xAmzTargetRekognitionServiceListUsersHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListUsers',
  postXAmzTargetRekognitionServiceListUsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
