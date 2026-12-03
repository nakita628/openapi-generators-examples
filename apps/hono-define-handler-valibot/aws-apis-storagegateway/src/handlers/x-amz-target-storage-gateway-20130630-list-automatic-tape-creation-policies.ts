import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies',
    postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
