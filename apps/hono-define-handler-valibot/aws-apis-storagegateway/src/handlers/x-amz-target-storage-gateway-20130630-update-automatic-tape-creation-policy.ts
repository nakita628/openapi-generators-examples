import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
    postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
