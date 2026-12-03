import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceCreateLunaClientHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceCreateLunaClientHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient',
  postXAmzTargetCloudHsmFrontendServiceCreateLunaClientHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
