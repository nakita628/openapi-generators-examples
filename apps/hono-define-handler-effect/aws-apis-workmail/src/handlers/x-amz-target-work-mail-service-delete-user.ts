import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteUserHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteUser',
  postXAmzTargetWorkMailServiceDeleteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
