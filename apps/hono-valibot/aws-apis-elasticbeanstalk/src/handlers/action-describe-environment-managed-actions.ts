import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDescribeEnvironmentManagedActionsHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentManagedActions',
    sValidator(
      'query',
      v.object({
        EnvironmentName: v.optional(v.string()),
        EnvironmentId: v.optional(v.string()),
        Status: v.optional(v.picklist(['Scheduled', 'Pending', 'Running', 'Unknown'])),
        Action: v.literal('DescribeEnvironmentManagedActions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeEnvironmentManagedActions',
    sValidator(
      'query',
      v.object({
        Action: v.literal('DescribeEnvironmentManagedActions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
