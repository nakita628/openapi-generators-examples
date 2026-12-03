import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateSmbLocalGroupsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups',
  postXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
