import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteUserHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteUser',
  postXAmzTargetTransferServiceDeleteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
