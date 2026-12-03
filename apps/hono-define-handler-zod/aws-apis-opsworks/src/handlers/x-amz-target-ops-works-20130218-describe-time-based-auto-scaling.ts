import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling',
  postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScalingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
