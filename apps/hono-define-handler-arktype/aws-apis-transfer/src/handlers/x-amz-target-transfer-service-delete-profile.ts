import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteProfileHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteProfileHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteProfile',
  postXAmzTargetTransferServiceDeleteProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
