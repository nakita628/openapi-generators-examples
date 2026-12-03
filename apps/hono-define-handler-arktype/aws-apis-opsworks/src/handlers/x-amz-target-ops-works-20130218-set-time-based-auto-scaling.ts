import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingHandler } from '../routes'

export const xAmzTargetOpsWorks20130218SetTimeBasedAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling',
  postXAmzTargetOpsWorks20130218SetTimeBasedAutoScalingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
