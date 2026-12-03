import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUpdateMailboxQuotaHandler } from '../routes'

export const xAmzTargetWorkMailServiceUpdateMailboxQuotaHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
  postXAmzTargetWorkMailServiceUpdateMailboxQuotaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
