import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
    postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
