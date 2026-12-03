import { Hono } from 'hono'
import { postXAmzTargetTransferServiceCreateConnectorHandler } from '../routes'

export const xAmzTargetTransferServiceCreateConnectorHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateConnector',
  postXAmzTargetTransferServiceCreateConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
