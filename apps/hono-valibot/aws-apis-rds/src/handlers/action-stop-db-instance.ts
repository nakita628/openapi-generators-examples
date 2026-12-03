import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionStopDbInstanceHandler = new Hono()
  .get(
    '/#Action=StopDBInstance',
    sValidator(
      'query',
      v.object({
        DBInstanceIdentifier: v.string(),
        DBSnapshotIdentifier: v.optional(v.string()),
        Action: v.literal('StopDBInstance'),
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
    '/#Action=StopDBInstance',
    sValidator(
      'query',
      v.object({ Action: v.literal('StopDBInstance'), Version: v.literal('2014-10-31') }),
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
