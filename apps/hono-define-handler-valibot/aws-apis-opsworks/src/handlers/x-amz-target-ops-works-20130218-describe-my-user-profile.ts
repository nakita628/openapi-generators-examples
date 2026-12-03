import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeMyUserProfileHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeMyUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile',
  postXAmzTargetOpsWorks20130218DescribeMyUserProfileHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
