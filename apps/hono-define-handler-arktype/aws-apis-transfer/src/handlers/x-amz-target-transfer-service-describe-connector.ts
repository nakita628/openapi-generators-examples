import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeConnectorHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeConnectorHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeConnector',
  postXAmzTargetTransferServiceDescribeConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
