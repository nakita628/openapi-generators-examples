import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
