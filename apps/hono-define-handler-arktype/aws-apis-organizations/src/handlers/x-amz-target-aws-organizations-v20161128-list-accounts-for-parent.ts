import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListAccountsForParentHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListAccountsForParentHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent',
  postXAmzTargetAWSOrganizationsV20161128ListAccountsForParentHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
