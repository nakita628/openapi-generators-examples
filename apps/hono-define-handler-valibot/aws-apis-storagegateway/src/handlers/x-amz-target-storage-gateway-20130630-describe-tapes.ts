import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeTapesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeTapesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeTapes',
  postXAmzTargetStorageGateway20130630DescribeTapesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
