import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy',
  postXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
