import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalableTargets',
  postXAmzTargetAnyScaleFrontendServiceDescribeScalableTargetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
