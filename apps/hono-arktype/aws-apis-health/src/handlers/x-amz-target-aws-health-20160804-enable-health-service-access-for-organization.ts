import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const xAmzTargetAwsHealth20160804EnableHealthServiceAccessForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.EnableHealthServiceAccessForOrganization',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSHealth_20160804.EnableHealthServiceAccessForOrganization'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
