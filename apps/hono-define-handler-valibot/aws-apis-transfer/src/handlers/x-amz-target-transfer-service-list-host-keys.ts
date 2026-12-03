import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListHostKeysHandler } from '../routes'

export const xAmzTargetTransferServiceListHostKeysHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListHostKeys',
  postXAmzTargetTransferServiceListHostKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
