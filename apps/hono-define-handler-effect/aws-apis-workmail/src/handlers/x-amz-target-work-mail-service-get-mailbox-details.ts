import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetMailboxDetailsHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetMailboxDetailsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMailboxDetails',
  postXAmzTargetWorkMailServiceGetMailboxDetailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
