import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceDescribeLunaClientHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceDescribeLunaClientHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient',
  postXAmzTargetCloudHsmFrontendServiceDescribeLunaClientHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
