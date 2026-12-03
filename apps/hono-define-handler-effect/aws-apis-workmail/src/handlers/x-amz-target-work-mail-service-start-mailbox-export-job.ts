import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceStartMailboxExportJobHandler } from '../routes'

export const xAmzTargetWorkMailServiceStartMailboxExportJobHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.StartMailboxExportJob',
  postXAmzTargetWorkMailServiceStartMailboxExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
