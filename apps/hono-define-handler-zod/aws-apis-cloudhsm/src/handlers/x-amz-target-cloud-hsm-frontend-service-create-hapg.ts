import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceCreateHapgHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceCreateHapgHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.CreateHapg',
  postXAmzTargetCloudHsmFrontendServiceCreateHapgHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
