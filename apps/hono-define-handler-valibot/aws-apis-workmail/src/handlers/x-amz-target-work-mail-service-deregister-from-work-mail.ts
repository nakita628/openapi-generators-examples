import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeregisterFromWorkMailHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeregisterFromWorkMailHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeregisterFromWorkMail',
  postXAmzTargetWorkMailServiceDeregisterFromWorkMailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
