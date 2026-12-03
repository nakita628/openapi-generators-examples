import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceDeleteHapgHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceDeleteHapgHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DeleteHapg',
  postXAmzTargetCloudHsmFrontendServiceDeleteHapgHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
