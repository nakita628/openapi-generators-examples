import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateResolverQueryLogConfigRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverCreateResolverQueryLogConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Resolver.CreateResolverQueryLogConfig'),
    }),
  ),
  sValidator('json', CreateResolverQueryLogConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
