import { Hono } from 'hono'
import { postXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationHandler } from '../routes'

export const xAmzTargetAwsHealth20160804EnableHealthServiceAccessForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization',
    postXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationHandler(
      async (c, { header }) => { throw new Error('Not implemented') },
    ),
  )
