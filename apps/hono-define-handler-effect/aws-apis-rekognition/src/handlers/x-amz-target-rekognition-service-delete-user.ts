import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteUserHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteUser',
  postXAmzTargetRekognitionServiceDeleteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
