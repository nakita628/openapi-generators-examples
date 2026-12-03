import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteConnectorHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteConnectorHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteConnector',
  postXAmzTargetTransferServiceDeleteConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
