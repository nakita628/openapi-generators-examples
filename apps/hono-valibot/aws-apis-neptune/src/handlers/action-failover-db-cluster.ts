import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionFailoverDbClusterHandler = new Hono()
  .get(
    '/#Action=FailoverDBCluster',
    sValidator(
      'query',
      v.object({
        DBClusterIdentifier: v.optional(v.string()),
        TargetDBInstanceIdentifier: v.optional(v.string()),
        Action: v.literal('FailoverDBCluster'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=FailoverDBCluster',
    sValidator(
      'query',
      v.object({ Action: v.literal('FailoverDBCluster'), Version: v.literal('2014-10-31') }),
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
