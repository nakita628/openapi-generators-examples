import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionAuthorizeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    sValidator(
      'query',
      v.object({
        CacheSecurityGroupName: v.string(),
        EC2SecurityGroupName: v.string(),
        EC2SecurityGroupOwnerId: v.string(),
        Action: v.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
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
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    sValidator(
      'query',
      v.object({
        Action: v.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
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
