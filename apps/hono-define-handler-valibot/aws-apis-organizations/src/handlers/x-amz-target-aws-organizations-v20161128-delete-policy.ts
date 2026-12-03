import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DeletePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DeletePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy',
  postXAmzTargetAWSOrganizationsV20161128DeletePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
