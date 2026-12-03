import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceListHapgsHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceListHapgsHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListHapgs',
  postXAmzTargetCloudHsmFrontendServiceListHapgsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
