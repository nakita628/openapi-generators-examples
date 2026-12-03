import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeExecutionHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeExecutionHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeExecution',
  postXAmzTargetTransferServiceDescribeExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
