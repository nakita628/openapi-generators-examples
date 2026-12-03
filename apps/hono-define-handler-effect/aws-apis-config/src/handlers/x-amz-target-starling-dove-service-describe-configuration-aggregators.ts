import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators',
  postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
