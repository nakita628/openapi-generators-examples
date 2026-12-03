import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101PutPolicyHandler } from '../routes'

export const xAmzTargetAwsfms20180101PutPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutPolicy',
  postXAmzTargetAWSFMS20180101PutPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
