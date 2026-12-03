import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceTestAvailabilityConfigurationHandler } from '../routes'

export const xAmzTargetWorkMailServiceTestAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration',
  postXAmzTargetWorkMailServiceTestAvailabilityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
