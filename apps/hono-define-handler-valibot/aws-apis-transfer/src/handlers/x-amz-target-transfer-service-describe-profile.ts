import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeProfileHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeProfileHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeProfile',
  postXAmzTargetTransferServiceDescribeProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
