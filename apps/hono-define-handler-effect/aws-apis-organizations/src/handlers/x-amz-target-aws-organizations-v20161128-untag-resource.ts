import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128UntagResourceHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.UntagResource',
  postXAmzTargetAWSOrganizationsV20161128UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
