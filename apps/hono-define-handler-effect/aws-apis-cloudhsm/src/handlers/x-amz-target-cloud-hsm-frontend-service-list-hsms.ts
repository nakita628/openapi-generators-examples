import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceListHsmsHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceListHsmsHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListHsms',
  postXAmzTargetCloudHsmFrontendServiceListHsmsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
