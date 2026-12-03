import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListServersHandler } from '../routes'

export const xAmzTargetTransferServiceListServersHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListServers',
  postXAmzTargetTransferServiceListServersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
