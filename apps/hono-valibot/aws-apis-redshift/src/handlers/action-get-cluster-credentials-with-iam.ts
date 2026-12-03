import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionGetClusterCredentialsWithIamHandler = new Hono()
  .get(
    '/#Action=GetClusterCredentialsWithIAM',
    sValidator(
      'query',
      v.object({
        DbName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        DurationSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('GetClusterCredentialsWithIAM'),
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
    '/#Action=GetClusterCredentialsWithIAM',
    sValidator(
      'query',
      v.object({
        Action: v.literal('GetClusterCredentialsWithIAM'),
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
