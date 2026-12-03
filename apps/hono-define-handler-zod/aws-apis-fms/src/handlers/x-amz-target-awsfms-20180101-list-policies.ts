import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListPoliciesHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListPolicies',
  postXAmzTargetAWSFMS20180101ListPoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
