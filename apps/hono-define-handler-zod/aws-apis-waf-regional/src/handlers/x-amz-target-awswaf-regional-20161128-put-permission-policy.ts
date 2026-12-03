import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128PutPermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128PutPermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.PutPermissionPolicy',
  postXAmzTargetAWSWAFRegional20161128PutPermissionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
