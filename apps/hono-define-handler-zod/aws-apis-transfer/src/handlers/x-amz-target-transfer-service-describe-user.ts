import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeUserHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeUserHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeUser',
  postXAmzTargetTransferServiceDescribeUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
