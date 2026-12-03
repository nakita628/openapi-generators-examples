import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128UpdatePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128UpdatePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
  postXAmzTargetAWSOrganizationsV20161128UpdatePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
