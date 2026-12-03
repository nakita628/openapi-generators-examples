import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteScalingPolicyHandler } from '../routes'

export const xAmzTargetGameLiftDeleteScalingPolicyHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteScalingPolicy',
  postXAmzTargetGameLiftDeleteScalingPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
