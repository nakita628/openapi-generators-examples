import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionAuthorizeClusterSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    sValidator(
      'query',
      v.object({
        ClusterSecurityGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        CIDRIP: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EC2SecurityGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EC2SecurityGroupOwnerId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('AuthorizeClusterSecurityGroupIngress'),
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
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    sValidator(
      'query',
      v.object({
        Action: v.literal('AuthorizeClusterSecurityGroupIngress'),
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
