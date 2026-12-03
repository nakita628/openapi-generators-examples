import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListAccessesHandler } from '../routes'

export const xAmzTargetTransferServiceListAccessesHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListAccesses',
  postXAmzTargetTransferServiceListAccessesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
