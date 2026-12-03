import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128PutResourcePolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128PutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy',
  postXAmzTargetAWSOrganizationsV20161128PutResourcePolicyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
