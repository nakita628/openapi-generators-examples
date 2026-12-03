import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128DeclineHandshakeHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128DeclineHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake',
  postXAmzTargetAWSOrganizationsV20161128DeclineHandshakeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
