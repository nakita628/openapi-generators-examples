import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListProfilesHandler } from '../routes'

export const xAmzTargetTransferServiceListProfilesHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListProfiles',
  postXAmzTargetTransferServiceListProfilesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
