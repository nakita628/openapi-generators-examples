import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling',
  postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScalingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
