import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDescribePartnersHandler = new Hono()
  .get(
    '/#Action=DescribePartners',
    sValidator(
      'query',
      v.object({
        AccountId: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
        ClusterIdentifier: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-]+$/), v.maxCodePoints(63)),
        DatabaseName: v.optional(
          v.pipe(v.string(), v.regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u), v.maxCodePoints(127)),
        ),
        PartnerName: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_]+$/), v.maxCodePoints(255)),
        ),
        Action: v.literal('DescribePartners'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DescribePartners',
    sValidator(
      'query',
      v.object({ Action: v.literal('DescribePartners'), Version: v.literal('2012-12-01') }),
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
