import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeConformancePacksHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeConformancePacksHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConformancePacks',
  postXAmzTargetStarlingDoveServiceDescribeConformancePacksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
