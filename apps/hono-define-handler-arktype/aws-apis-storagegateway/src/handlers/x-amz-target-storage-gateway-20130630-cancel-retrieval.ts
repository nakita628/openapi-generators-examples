import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CancelRetrievalHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CancelRetrievalHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CancelRetrieval',
  postXAmzTargetStorageGateway20130630CancelRetrievalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
