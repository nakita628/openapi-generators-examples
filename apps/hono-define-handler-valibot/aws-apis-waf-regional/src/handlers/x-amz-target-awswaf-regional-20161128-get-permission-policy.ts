import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128GetPermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128GetPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetPermissionPolicy',
  postXAmzTargetAWSWAFRegional20161128GetPermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
