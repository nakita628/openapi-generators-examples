import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceDeleteHsmHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceDeleteHsmHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DeleteHsm',
  postXAmzTargetCloudHsmFrontendServiceDeleteHsmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
