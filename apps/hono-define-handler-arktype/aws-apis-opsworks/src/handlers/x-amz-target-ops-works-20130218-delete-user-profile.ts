import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeleteUserProfileHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeleteUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile',
  postXAmzTargetOpsWorks20130218DeleteUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
