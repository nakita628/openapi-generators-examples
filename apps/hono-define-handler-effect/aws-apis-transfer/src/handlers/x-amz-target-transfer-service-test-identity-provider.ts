import { Hono } from 'hono'
import { postXAmzTargetTransferServiceTestIdentityProviderHandler } from '../routes'

export const xAmzTargetTransferServiceTestIdentityProviderHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.TestIdentityProvider',
  postXAmzTargetTransferServiceTestIdentityProviderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
