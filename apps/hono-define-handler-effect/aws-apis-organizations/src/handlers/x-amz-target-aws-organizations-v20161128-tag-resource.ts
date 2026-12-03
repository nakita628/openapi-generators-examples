import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128TagResourceHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.TagResource',
  postXAmzTargetAWSOrganizationsV20161128TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
