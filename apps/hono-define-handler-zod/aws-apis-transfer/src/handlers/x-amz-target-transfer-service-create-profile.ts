import { Hono } from 'hono'
import { postXAmzTargetTransferServiceCreateProfileHandler } from '../routes'

export const xAmzTargetTransferServiceCreateProfileHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateProfile',
  postXAmzTargetTransferServiceCreateProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
