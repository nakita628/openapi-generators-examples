import { Hono } from 'hono'
import { postXAmzTargetGameLiftPutScalingPolicyHandler } from '../routes'

export const xAmzTargetGameLiftPutScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.PutScalingPolicy',
  postXAmzTargetGameLiftPutScalingPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
