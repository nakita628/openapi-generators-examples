import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateProfileHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateProfileHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateProfile',
  postXAmzTargetTransferServiceUpdateProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
