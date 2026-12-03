import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128AcceptHandshakeHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128AcceptHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake',
  postXAmzTargetAWSOrganizationsV20161128AcceptHandshakeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
