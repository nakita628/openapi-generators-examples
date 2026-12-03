import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateUserHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateUser',
  postXAmzTargetWorkMailServiceCreateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
