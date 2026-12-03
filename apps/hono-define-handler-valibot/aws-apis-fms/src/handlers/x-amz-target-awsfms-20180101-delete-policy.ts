import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101DeletePolicyHandler } from '../routes'

export const xAmzTargetAwsfms20180101DeletePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.DeletePolicy',
  postXAmzTargetAWSFMS20180101DeletePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
