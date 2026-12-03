import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceGetConfigHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceGetConfigHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.GetConfig',
  postXAmzTargetCloudHsmFrontendServiceGetConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
