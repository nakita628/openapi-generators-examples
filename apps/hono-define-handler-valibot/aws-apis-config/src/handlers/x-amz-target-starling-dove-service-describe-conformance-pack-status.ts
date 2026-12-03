import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConformancePackStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConformancePackStatusHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus',
  postXAmzTargetStarlingDoveServiceDescribeConformancePackStatusHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
