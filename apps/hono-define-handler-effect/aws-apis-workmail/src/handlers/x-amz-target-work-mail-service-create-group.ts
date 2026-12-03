import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateGroupHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateGroup',
  postXAmzTargetWorkMailServiceCreateGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
