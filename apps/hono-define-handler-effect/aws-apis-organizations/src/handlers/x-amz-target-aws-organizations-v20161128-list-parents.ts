import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListParentsHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListParentsHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListParents',
  postXAmzTargetAWSOrganizationsV20161128ListParentsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
