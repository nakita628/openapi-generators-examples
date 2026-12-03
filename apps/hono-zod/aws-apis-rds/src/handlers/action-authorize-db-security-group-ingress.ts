import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionAuthorizeDbSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeDBSecurityGroupIngress',
    sValidator(
      'query',
      z.object({
        DBSecurityGroupName: z.string(),
        CIDRIP: z.string().exactOptional(),
        EC2SecurityGroupName: z.string().exactOptional(),
        EC2SecurityGroupId: z.string().exactOptional(),
        EC2SecurityGroupOwnerId: z.string().exactOptional(),
        Action: z.literal('AuthorizeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AuthorizeDBSecurityGroupIngress',
    sValidator(
      'query',
      z.object({
        Action: z.literal('AuthorizeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
