import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCreateUserHandler } from '../routes'

export const xAmzTargetRekognitionServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateUser',
  postXAmzTargetRekognitionServiceCreateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
