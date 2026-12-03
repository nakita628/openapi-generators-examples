import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616AssociateDRTRoleHandler } from '../routes'

export const xAmzTargetAwsShield20160616AssociateDrtRoleHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.AssociateDRTRole',
  postXAmzTargetAWSShield20160616AssociateDRTRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
