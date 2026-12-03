import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListTargetsForPolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy',
  postXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
