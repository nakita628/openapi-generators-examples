import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations',
    postXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
