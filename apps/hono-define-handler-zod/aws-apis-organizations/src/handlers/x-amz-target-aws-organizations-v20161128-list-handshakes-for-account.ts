import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListHandshakesForAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount',
  postXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
