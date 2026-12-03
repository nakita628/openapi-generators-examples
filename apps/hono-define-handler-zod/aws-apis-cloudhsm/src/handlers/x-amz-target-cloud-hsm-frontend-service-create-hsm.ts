import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceCreateHsmHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceCreateHsmHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.CreateHsm',
  postXAmzTargetCloudHsmFrontendServiceCreateHsmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
