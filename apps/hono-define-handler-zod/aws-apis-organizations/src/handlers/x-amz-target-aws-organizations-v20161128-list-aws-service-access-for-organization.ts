import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListAwsServiceAccessForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization',
    postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
