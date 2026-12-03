import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DetachPolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DetachPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy',
  postXAmzTargetAWSOrganizationsV20161128DetachPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
