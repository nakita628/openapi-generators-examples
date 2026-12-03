import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListFileSharesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListFileSharesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListFileShares',
  postXAmzTargetStorageGateway20130630ListFileSharesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
