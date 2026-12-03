import { Hono } from 'hono'
import { postXAmzTargetTransferServiceStartServerHandler } from '../routes'

export const xAmzTargetTransferServiceStartServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.StartServer',
  postXAmzTargetTransferServiceStartServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
