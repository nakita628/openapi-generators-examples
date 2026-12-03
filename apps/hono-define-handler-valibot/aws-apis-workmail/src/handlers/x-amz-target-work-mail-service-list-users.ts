import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListUsersHandler } from '../routes'

export const xAmzTargetWorkMailServiceListUsersHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListUsers',
  postXAmzTargetWorkMailServiceListUsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
