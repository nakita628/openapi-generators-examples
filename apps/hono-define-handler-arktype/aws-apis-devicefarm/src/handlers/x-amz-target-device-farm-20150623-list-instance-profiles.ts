import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListInstanceProfilesHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListInstanceProfilesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListInstanceProfiles',
  postXAmzTargetDeviceFarm20150623ListInstanceProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
