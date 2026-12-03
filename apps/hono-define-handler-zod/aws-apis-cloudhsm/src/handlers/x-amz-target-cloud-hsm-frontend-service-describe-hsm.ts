import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceDescribeHsmHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceDescribeHsmHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DescribeHsm',
  postXAmzTargetCloudHsmFrontendServiceDescribeHsmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
