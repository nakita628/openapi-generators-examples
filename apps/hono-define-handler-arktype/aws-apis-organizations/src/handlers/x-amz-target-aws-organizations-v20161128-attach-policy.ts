import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128AttachPolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128AttachPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy',
  postXAmzTargetAWSOrganizationsV20161128AttachPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
