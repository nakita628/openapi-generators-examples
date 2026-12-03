import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListRootsHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListRootsHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListRoots',
  postXAmzTargetAWSOrganizationsV20161128ListRootsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
