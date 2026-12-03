import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateUserHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateUserHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateUser',
  postXAmzTargetTransferServiceUpdateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
