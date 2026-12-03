import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetResolverQueryLogConfigPolicyRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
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
      'x-amz-target': z.literal('Route53Resolver.GetResolverQueryLogConfigPolicy'),
    }),
  ),
  sValidator('json', GetResolverQueryLogConfigPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
