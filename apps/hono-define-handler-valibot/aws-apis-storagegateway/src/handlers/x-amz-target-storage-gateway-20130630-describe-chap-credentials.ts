import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeChapCredentialsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeChapCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials',
  postXAmzTargetStorageGateway20130630DescribeChapCredentialsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
