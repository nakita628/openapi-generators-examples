import { Hono } from 'hono'
import { postXAmzTargetTransferServiceStopServerHandler } from '../routes'

export const xAmzTargetTransferServiceStopServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.StopServer',
  postXAmzTargetTransferServiceStopServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
