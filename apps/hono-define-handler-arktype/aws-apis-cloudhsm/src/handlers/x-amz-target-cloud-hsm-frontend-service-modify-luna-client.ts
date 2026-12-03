import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceModifyLunaClientHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceModifyLunaClientHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient',
  postXAmzTargetCloudHsmFrontendServiceModifyLunaClientHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
