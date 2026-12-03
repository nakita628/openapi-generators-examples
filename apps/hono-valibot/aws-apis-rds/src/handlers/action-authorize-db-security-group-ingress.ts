import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionAuthorizeDbSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeDBSecurityGroupIngress',
    sValidator(
      'query',
      v.object({
        DBSecurityGroupName: v.string(),
        CIDRIP: v.optional(v.string()),
        EC2SecurityGroupName: v.optional(v.string()),
        EC2SecurityGroupId: v.optional(v.string()),
        EC2SecurityGroupOwnerId: v.optional(v.string()),
        Action: v.literal('AuthorizeDBSecurityGroupIngress'),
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
    '/#Action=AuthorizeDBSecurityGroupIngress',
    sValidator(
      'query',
      v.object({
        Action: v.literal('AuthorizeDBSecurityGroupIngress'),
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
