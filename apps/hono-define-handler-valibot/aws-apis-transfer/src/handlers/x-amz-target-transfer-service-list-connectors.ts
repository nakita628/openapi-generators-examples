import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListConnectorsHandler } from '../routes'

export const xAmzTargetTransferServiceListConnectorsHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListConnectors',
  postXAmzTargetTransferServiceListConnectorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
