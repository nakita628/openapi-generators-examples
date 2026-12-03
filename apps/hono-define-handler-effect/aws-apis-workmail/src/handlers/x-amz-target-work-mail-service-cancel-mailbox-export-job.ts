import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCancelMailboxExportJobHandler } from '../routes'

export const xAmzTargetWorkMailServiceCancelMailboxExportJobHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CancelMailboxExportJob',
  postXAmzTargetWorkMailServiceCancelMailboxExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
