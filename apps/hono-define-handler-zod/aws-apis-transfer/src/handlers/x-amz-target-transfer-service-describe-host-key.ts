import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeHostKeyHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeHostKeyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeHostKey',
  postXAmzTargetTransferServiceDescribeHostKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
