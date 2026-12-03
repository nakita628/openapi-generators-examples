import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationHandler } from '../routes'

export const xAmzTargetWorkMailServiceUpdateAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
  postXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
