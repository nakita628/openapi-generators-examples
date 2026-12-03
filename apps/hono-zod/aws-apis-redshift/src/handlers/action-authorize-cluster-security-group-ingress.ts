import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionAuthorizeClusterSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    sValidator(
      'query',
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        CIDRIP: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    sValidator(
      'query',
      z.object({
        Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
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
