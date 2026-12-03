import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationHandler } from '../routes'

export const xAmzTargetAwsHealth20160804DisableHealthServiceAccessForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DisableHealthServiceAccessForOrganization',
    postXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationHandler(
      async (c, { header }) => { throw new Error('Not implemented') },
    ),
  )
