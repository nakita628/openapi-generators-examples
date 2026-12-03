import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceDeleteLunaClientHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceDeleteLunaClientHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient',
  postXAmzTargetCloudHsmFrontendServiceDeleteLunaClientHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
