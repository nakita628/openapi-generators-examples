import { Hono } from 'hono'
import { postXAmzTargetAWSWAFRegional20161128DeletePermissionPolicyHandler } from '../routes'

export const xAmzTargetAwswafRegional20161128DeletePermissionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeletePermissionPolicy',
  postXAmzTargetAWSWAFRegional20161128DeletePermissionPolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
