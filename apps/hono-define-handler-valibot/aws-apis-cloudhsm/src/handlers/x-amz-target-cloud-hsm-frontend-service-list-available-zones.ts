import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceListAvailableZonesHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceListAvailableZonesHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones',
  postXAmzTargetCloudHsmFrontendServiceListAvailableZonesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
