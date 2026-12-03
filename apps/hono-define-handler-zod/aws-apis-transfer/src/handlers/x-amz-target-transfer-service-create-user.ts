import { Hono } from 'hono'
import { postXAmzTargetTransferServiceCreateUserHandler } from '../routes'

export const xAmzTargetTransferServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateUser',
  postXAmzTargetTransferServiceCreateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
