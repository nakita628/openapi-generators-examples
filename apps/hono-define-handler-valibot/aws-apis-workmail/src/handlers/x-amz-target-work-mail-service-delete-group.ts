import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteGroupHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteGroup',
  postXAmzTargetWorkMailServiceDeleteGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
