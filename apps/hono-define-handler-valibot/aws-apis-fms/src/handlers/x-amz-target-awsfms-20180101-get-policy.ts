import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101GetPolicyHandler } from '../routes'

export const xAmzTargetAwsfms20180101GetPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetPolicy',
  postXAmzTargetAWSFMS20180101GetPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
