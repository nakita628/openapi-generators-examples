import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListDelegatedServicesForAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
