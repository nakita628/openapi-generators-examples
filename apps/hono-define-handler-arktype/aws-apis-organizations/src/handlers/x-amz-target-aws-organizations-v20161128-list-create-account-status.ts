import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListCreateAccountStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus',
  postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
