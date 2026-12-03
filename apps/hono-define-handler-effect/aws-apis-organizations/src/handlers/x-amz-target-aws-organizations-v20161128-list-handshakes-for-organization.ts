import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListHandshakesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization',
    postXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
