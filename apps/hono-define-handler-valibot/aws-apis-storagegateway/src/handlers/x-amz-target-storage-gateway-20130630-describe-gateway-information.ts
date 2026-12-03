import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeGatewayInformationHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeGatewayInformationHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation',
  postXAmzTargetStorageGateway20130630DescribeGatewayInformationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
