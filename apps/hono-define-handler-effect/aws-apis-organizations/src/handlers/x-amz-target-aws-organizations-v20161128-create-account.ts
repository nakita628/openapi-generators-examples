import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128CreateAccountHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128CreateAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount',
  postXAmzTargetAWSOrganizationsV20161128CreateAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
