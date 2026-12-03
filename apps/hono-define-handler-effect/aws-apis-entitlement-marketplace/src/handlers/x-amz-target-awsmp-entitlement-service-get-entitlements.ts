import { Hono } from 'hono'
import { postXAmzTargetAWSMPEntitlementServiceGetEntitlementsHandler } from '../routes'

export const xAmzTargetAwsmpEntitlementServiceGetEntitlementsHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPEntitlementService.GetEntitlements',
  postXAmzTargetAWSMPEntitlementServiceGetEntitlementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
