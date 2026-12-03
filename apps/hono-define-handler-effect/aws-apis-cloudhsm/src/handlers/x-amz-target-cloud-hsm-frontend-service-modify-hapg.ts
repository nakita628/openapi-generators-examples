import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceModifyHapgHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceModifyHapgHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ModifyHapg',
  postXAmzTargetCloudHsmFrontendServiceModifyHapgHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
