import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeServerHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeServer',
  postXAmzTargetTransferServiceDescribeServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
