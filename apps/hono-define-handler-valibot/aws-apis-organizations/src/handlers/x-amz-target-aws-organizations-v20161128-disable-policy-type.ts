import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DisablePolicyTypeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType',
  postXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
