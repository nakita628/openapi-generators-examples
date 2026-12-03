import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeComplianceByResourceHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeComplianceByResourceHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource',
  postXAmzTargetStarlingDoveServiceDescribeComplianceByResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
