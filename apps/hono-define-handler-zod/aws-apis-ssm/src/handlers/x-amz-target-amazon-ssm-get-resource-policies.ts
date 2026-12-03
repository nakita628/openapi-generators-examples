import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetResourcePoliciesHandler } from '../routes'

export const xAmzTargetAmazonSsmGetResourcePoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
  postXAmzTargetAmazonSSMGetResourcePoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
