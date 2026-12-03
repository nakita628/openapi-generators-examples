import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128CancelHandshakeHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128CancelHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake',
  postXAmzTargetAWSOrganizationsV20161128CancelHandshakeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
