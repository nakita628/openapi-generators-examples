import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceDescribeHapgHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceDescribeHapgHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DescribeHapg',
  postXAmzTargetCloudHsmFrontendServiceDescribeHapgHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
