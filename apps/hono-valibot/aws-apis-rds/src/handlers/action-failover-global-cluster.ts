import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionFailoverGlobalClusterHandler = new Hono()
  .get(
    '/#Action=FailoverGlobalCluster',
    sValidator(
      'query',
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        TargetDbClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        Action: v.literal('FailoverGlobalCluster'),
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
    '/#Action=FailoverGlobalCluster',
    sValidator(
      'query',
      v.object({ Action: v.literal('FailoverGlobalCluster'), Version: v.literal('2014-10-31') }),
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
