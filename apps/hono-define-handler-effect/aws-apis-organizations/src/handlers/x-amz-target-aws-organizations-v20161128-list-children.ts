import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListChildrenHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListChildrenHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListChildren',
  postXAmzTargetAWSOrganizationsV20161128ListChildrenHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
