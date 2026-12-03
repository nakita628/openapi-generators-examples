import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218CreateUserProfileHandler } from '../routes'

export const xAmzTargetOpsWorks20130218CreateUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.CreateUserProfile',
  postXAmzTargetOpsWorks20130218CreateUserProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
