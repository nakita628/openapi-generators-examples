import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128CreatePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128CreatePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy',
  postXAmzTargetAWSOrganizationsV20161128CreatePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
