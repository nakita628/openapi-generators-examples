import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateAvailabilityConfigurationHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
  postXAmzTargetWorkMailServiceCreateAvailabilityConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
