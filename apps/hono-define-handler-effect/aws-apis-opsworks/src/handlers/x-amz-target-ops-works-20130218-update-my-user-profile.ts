import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateMyUserProfileHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateMyUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile',
  postXAmzTargetOpsWorks20130218UpdateMyUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
