import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus',
    postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
