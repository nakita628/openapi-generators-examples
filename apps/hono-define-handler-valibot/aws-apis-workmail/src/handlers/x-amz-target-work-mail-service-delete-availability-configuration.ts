import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
  postXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
