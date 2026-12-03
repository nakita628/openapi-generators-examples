import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutRemediationConfigurationsHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutRemediationConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations',
  postXAmzTargetStarlingDoveServicePutRemediationConfigurationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
