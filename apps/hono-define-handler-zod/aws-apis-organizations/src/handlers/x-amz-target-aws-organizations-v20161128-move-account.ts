import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128MoveAccountHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128MoveAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount',
  postXAmzTargetAWSOrganizationsV20161128MoveAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
