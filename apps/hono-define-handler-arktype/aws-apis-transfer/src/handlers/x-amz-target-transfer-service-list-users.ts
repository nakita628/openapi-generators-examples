import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListUsersHandler } from '../routes'

export const xAmzTargetTransferServiceListUsersHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListUsers',
  postXAmzTargetTransferServiceListUsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
