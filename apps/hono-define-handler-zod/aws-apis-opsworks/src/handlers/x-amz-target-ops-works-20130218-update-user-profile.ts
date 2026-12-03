import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateUserProfileHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile',
  postXAmzTargetOpsWorks20130218UpdateUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
