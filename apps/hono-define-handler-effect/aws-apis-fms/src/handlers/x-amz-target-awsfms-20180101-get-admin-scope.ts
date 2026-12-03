import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetAdminScopeHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetAdminScopeHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetAdminScope',
  postXAmzTargetAWSFMS20180101GetAdminScopeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
