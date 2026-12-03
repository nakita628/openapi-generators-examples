import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceModifyHsmHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceModifyHsmHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ModifyHsm',
  postXAmzTargetCloudHsmFrontendServiceModifyHsmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
