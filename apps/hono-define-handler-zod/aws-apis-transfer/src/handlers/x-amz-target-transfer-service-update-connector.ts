import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateConnectorHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateConnectorHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateConnector',
  postXAmzTargetTransferServiceUpdateConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
