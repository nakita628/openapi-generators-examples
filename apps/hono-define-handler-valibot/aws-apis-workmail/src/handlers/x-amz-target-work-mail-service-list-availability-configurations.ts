import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListAvailabilityConfigurationsHandler } from '../routes'

export const xAmzTargetWorkMailServiceListAvailabilityConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
  postXAmzTargetWorkMailServiceListAvailabilityConfigurationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
