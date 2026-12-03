import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128RemoveAccountFromOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization',
    postXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
