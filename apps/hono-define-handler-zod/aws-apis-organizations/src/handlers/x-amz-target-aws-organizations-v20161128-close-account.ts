import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128CloseAccountHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128CloseAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount',
  postXAmzTargetAWSOrganizationsV20161128CloseAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
