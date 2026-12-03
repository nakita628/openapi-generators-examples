import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServicePutScalingPolicyHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServicePutScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.PutScalingPolicy',
  postXAmzTargetAnyScaleFrontendServicePutScalingPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
