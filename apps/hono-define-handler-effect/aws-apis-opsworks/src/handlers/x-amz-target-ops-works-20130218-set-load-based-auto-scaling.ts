import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingHandler } from '../routes'

export const xAmzTargetOpsWorks20130218SetLoadBasedAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling',
  postXAmzTargetOpsWorks20130218SetLoadBasedAutoScalingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
