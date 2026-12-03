import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations',
  postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
