import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DisassociateDRTRoleHandler } from '../routes'

export const xAmzTargetAwsShield20160616DisassociateDrtRoleHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
  postXAmzTargetAWSShield20160616DisassociateDRTRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
