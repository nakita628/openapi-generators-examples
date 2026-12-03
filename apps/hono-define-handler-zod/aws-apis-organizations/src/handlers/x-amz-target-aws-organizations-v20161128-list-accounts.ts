import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListAccountsHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListAccountsHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts',
  postXAmzTargetAWSOrganizationsV20161128ListAccountsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
