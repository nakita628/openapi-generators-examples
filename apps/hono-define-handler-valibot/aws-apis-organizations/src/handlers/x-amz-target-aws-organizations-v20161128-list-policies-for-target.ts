import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListPoliciesForTargetHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget',
  postXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
