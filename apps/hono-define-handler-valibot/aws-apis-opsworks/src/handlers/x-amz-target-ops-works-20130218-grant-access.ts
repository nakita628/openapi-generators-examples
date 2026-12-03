import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218GrantAccessHandler } from '../routes'

export const xAmzTargetOpsWorks20130218GrantAccessHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.GrantAccess',
  postXAmzTargetOpsWorks20130218GrantAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
