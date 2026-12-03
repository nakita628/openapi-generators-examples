import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource',
  postXAmzTargetAWSOrganizationsV20161128ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
