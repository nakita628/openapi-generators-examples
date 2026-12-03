import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeAccessHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeAccessHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeAccess',
  postXAmzTargetTransferServiceDescribeAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
