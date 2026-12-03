import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeTapeArchivesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeTapeArchivesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives',
  postXAmzTargetStorageGateway20130630DescribeTapeArchivesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
