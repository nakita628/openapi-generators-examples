import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListPoliciesHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies',
  postXAmzTargetAWSOrganizationsV20161128ListPoliciesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
