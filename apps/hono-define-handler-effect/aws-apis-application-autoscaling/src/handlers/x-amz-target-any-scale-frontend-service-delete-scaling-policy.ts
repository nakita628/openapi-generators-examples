import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.DeleteScalingPolicy',
  postXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
