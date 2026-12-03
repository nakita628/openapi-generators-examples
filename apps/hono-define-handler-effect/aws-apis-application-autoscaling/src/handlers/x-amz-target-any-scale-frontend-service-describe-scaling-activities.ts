import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities',
  postXAmzTargetAnyScaleFrontendServiceDescribeScalingActivitiesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
