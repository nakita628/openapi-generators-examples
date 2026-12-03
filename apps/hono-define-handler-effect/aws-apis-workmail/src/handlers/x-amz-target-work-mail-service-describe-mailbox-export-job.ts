import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDescribeMailboxExportJobHandler } from '../routes'

export const xAmzTargetWorkMailServiceDescribeMailboxExportJobHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeMailboxExportJob',
  postXAmzTargetWorkMailServiceDescribeMailboxExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
