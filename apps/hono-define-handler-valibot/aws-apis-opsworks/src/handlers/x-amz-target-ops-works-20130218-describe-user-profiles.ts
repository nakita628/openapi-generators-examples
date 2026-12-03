import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeUserProfilesHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeUserProfilesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles',
  postXAmzTargetOpsWorks20130218DescribeUserProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
